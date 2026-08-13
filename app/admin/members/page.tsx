import { prisma } from "@/lib/prisma";
import { recentAttendanceCutoff } from "@/lib/recent-attendance";
import { setMemberStatus } from "./actions";

export const dynamic = "force-dynamic";

interface AttendeeSummary {
  key: string;
  displayName: string;
  email: string | null;
  firstAttendedAt: Date;
  lastAttendedAt: Date;
  meetingIds: Set<string>;
  attendedSeconds: number;
}

function attendeeKey(record: {
  email: string | null;
  identityId: string | null;
  displayName: string;
}) {
  if (record.email) return `email:${record.email.toLowerCase()}`;
  if (record.identityId) return `identity:${record.identityId}`;
  return `name:${record.displayName.trim().toLowerCase()}`;
}

function dateLabel(value: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  }).format(value);
}

export default async function MembersPage() {
  const cutoff = recentAttendanceCutoff(new Date());
  const [members, attendanceRecords] = await Promise.all([
    prisma.member.findMany({ orderBy: { lastConfirmedAt: "desc" } }),
    prisma.meetingAttendance.findMany({
      where: { meetingStartAt: { gte: cutoff } },
      orderBy: { meetingStartAt: "desc" },
    }),
  ]);
  const attendees = new Map<string, AttendeeSummary>();
  for (const record of attendanceRecords) {
    const key = attendeeKey(record);
    const current = attendees.get(key);
    if (!current) {
      attendees.set(key, {
        key,
        displayName: record.displayName,
        email: record.email,
        firstAttendedAt: record.meetingStartAt,
        lastAttendedAt: record.meetingStartAt,
        meetingIds: new Set([record.sourceMeetingId]),
        attendedSeconds: record.attendedSeconds,
      });
      continue;
    }
    current.meetingIds.add(record.sourceMeetingId);
    current.attendedSeconds += record.attendedSeconds;
    if (record.meetingStartAt < current.firstAttendedAt) {
      current.firstAttendedAt = record.meetingStartAt;
    }
    if (record.meetingStartAt > current.lastAttendedAt) {
      current.lastAttendedAt = record.meetingStartAt;
      current.displayName = record.displayName;
      current.email = record.email ?? current.email;
    }
  }
  const recentAttendees = [...attendees.values()].sort(
    (a, b) => b.lastAttendedAt.getTime() - a.lastAttendedAt.getTime(),
  );

  return (
    <>
      <div className="topbar">
        <div>
          <h1>Members</h1>
          <p className="small" style={{ color: "var(--ink-3)", marginTop: 5 }}>
            Meeting attendees and people who joined through the website.
          </p>
        </div>
        <a href="/api/admin/members.csv" className="btn sm" download>
          Export website members
        </a>
      </div>

      <section style={{ marginBottom: 36 }}>
        <h2 style={{ fontSize: 16, marginBottom: 6 }}>Recent meeting attendees</h2>
        <p className="small" style={{ color: "var(--ink-3)", marginBottom: 14 }}>
          Teams attendees from the past two months. Attendance does not subscribe
          someone to email.
        </p>
        {recentAttendees.length === 0 ? (
          <p className="small" style={{ color: "var(--ink-3)" }}>
            No Teams attendance records have been imported for this window.
          </p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Meetings</th>
                <th>First attended</th>
                <th>Last attended</th>
                <th>Time in meetings</th>
              </tr>
            </thead>
            <tbody>
              {recentAttendees.map((attendee) => (
                <tr key={attendee.key}>
                  <td>{attendee.displayName}</td>
                  <td>{attendee.email ?? "Not provided by Teams"}</td>
                  <td>{attendee.meetingIds.size}</td>
                  <td>{dateLabel(attendee.firstAttendedAt)}</td>
                  <td>{dateLabel(attendee.lastAttendedAt)}</td>
                  <td>{Math.round(attendee.attendedSeconds / 60)} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section>
        <h2 style={{ fontSize: 16, marginBottom: 6 }}>
          Joined through the website
        </h2>
        <p className="small" style={{ color: "var(--ink-3)", marginBottom: 14 }}>
          These people used the website form and are also subscribed to Friday
          updates.
        </p>
        {members.length === 0 ? (
          <p className="small" style={{ color: "var(--ink-3)" }}>
            No one has joined through the website yet.
          </p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Last confirmed</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id}>
                  <td>{member.email}</td>
                  <td>
                    <span
                      style={{
                        color:
                          member.status === "active"
                            ? "var(--signal, #2ecc71)"
                            : "var(--ink-3)",
                      }}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td>{member.registeredAt.toISOString().slice(0, 10)}</td>
                  <td>{member.lastConfirmedAt.toISOString().slice(0, 10)}</td>
                  <td>
                    <ToggleMemberStatus
                      id={member.id}
                      current={member.status}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}

function ToggleMemberStatus({
  id,
  current,
}: {
  id: string;
  current: "active" | "inactive";
}) {
  const next = current === "active" ? "inactive" : "active";
  return (
    <form
      action={async () => {
        "use server";
        await setMemberStatus(id, next);
      }}
    >
      <button
        type="submit"
        className="small"
        style={{
          background: "transparent",
          border: "1px solid var(--line)",
          borderRadius: 6,
          padding: "4px 10px",
          cursor: "pointer",
          color: "var(--ink-2)",
        }}
      >
        {current === "active" ? "Mark inactive" : "Reactivate"}
      </button>
    </form>
  );
}
