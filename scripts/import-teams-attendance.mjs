import { createHash, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Client } = pg;

function parseTeamsDate(value) {
  const match = value?.trim().match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{2,4}),\s*(\d{1,2}):(\d{2}):(\d{2})\s*([AP]M)$/i,
  );
  if (!match) return null;
  const [, month, day, rawYear, rawHour, minute, second, meridiem] = match;
  const year = rawYear.length === 2 ? 2000 + Number(rawYear) : Number(rawYear);
  let hour = Number(rawHour) % 12;
  if (meridiem.toUpperCase() === "PM") hour += 12;
  // Incubator meetings in this import window were held during Eastern daylight time.
  return new Date(
    `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}T${String(hour).padStart(2, "0")}:${minute}:${second}-04:00`,
  );
}

function durationSeconds(value) {
  const parts = Object.fromEntries(
    [...(value ?? "").matchAll(/(\d+)\s*(h|m|s)/gi)].map((match) => [
      match[2].toLowerCase(),
      Number(match[1]),
    ]),
  );
  return (parts.h ?? 0) * 3600 + (parts.m ?? 0) * 60 + (parts.s ?? 0);
}

export function parseAttendanceReport(text, filename) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  const summary = new Map();
  for (let index = 1; index < lines.length; index += 1) {
    if (!lines[index].trim()) break;
    const [key, value] = lines[index].split("\t");
    summary.set(key, value);
  }
  const marker = lines.indexOf("2. Participants");
  if (marker < 0) throw new Error(`${filename}: participants section not found`);
  const headers = lines[marker + 1].split("\t");
  const startAt = parseTeamsDate(summary.get("Start time"));
  const endAt = parseTeamsDate(summary.get("End time"));
  if (!startAt || !endAt) throw new Error(`${filename}: meeting dates are invalid`);

  const sourceMeetingId = createHash("sha256")
    .update(`${summary.get("Meeting title") ?? "AI Incubator Meeting"}|${startAt.toISOString()}`)
    .digest("hex");
  const reportId = createHash("sha256")
    .update(`${path.basename(filename)}|${startAt.toISOString()}|${endAt.toISOString()}`)
    .digest("hex");
  const records = [];
  for (let index = marker + 2; index < lines.length; index += 1) {
    if (!lines[index].trim() || lines[index] === "3. In-Meeting Activities") break;
    const values = lines[index].split("\t");
    const row = Object.fromEntries(headers.map((header, offset) => [header, values[offset] ?? ""]));
    const displayName = row.Name.trim();
    if (!displayName) continue;
    const email = (row.Email || row["Participant ID (UPN)"]).trim().toLowerCase() || null;
    const identityId = row["Participant ID (UPN)"].trim() || null;
    const firstJoinedAt = parseTeamsDate(row["First Join"]);
    const lastLeftAt = parseTeamsDate(row["Last Leave"]);
    const sourceKey = createHash("sha256")
      .update(`${reportId}|${email ?? identityId ?? displayName.toLowerCase()}|${row["First Join"]}|${row["Last Leave"]}`)
      .digest("hex");
    records.push({
      sourceKey,
      sourceMeetingId,
      reportId,
      meetingStartAt: startAt,
      meetingEndAt: endAt,
      email,
      identityId,
      displayName,
      role: row.Role.trim() || null,
      attendedSeconds: durationSeconds(row["In-Meeting Duration"]),
      firstJoinedAt,
      lastLeftAt,
    });
  }
  return { startAt, endAt, records };
}

async function readReportText(file) {
  const contents = await readFile(file);
  if (contents[0] === 0xff && contents[1] === 0xfe) {
    return contents.subarray(2).toString("utf16le");
  }
  return contents.toString("utf8");
}

async function main() {
  const files = process.argv.slice(2);
  if (files.length === 0) throw new Error("Pass one or more Teams attendance report files");
  const databaseUrl = process.env.DATABASE_URL_UNPOOLED ?? process.env.DIRECT_URL ?? process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("A database URL is required");
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();
  let imported = 0;
  let summary;
  try {
    await client.query("BEGIN");
    for (const file of files) {
      const report = parseAttendanceReport(await readReportText(file), file);
      // Ignore accidental organizer-only starts shorter than 30 seconds.
      if (report.endAt.getTime() - report.startAt.getTime() < 30_000) continue;
      for (const row of report.records) {
        await client.query(
          `INSERT INTO "MeetingAttendance" (
            "id", "sourceKey", "sourceMeetingId", "reportId", "meetingStartAt", "meetingEndAt",
            "email", "identityId", "displayName", "role", "attendedSeconds", "firstJoinedAt", "lastLeftAt", "updatedAt"
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,CURRENT_TIMESTAMP)
          ON CONFLICT ("sourceKey") DO UPDATE SET
            "email" = EXCLUDED."email", "identityId" = EXCLUDED."identityId",
            "displayName" = EXCLUDED."displayName", "role" = EXCLUDED."role",
            "attendedSeconds" = EXCLUDED."attendedSeconds", "firstJoinedAt" = EXCLUDED."firstJoinedAt",
            "lastLeftAt" = EXCLUDED."lastLeftAt", "updatedAt" = CURRENT_TIMESTAMP`,
          [randomUUID(), row.sourceKey, row.sourceMeetingId, row.reportId, row.meetingStartAt,
            row.meetingEndAt, row.email, row.identityId, row.displayName, row.role,
            row.attendedSeconds, row.firstJoinedAt, row.lastLeftAt],
        );
        imported += 1;
      }
    }
    await client.query("COMMIT");
    const result = await client.query(
      `SELECT COUNT(*)::int AS records,
        COUNT(DISTINCT "sourceMeetingId")::int AS meetings,
        COUNT(DISTINCT COALESCE("email", "identityId", lower("displayName")))::int AS people
      FROM "MeetingAttendance"`,
    );
    summary = result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    await client.end();
  }
  process.stdout.write(
    `Imported ${imported} private attendance records. ` +
      `Roster now contains ${summary.people} people across ${summary.meetings} meetings.\n`,
  );
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))
) {
  main().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
