import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { fridaySeries } from "@/content/fridays";

export const alt = "AI@UK Incubator · Spring 2027 Speaker Series";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

// Keep the link preview in sync with the page's roster and original headshots.
async function asset(path: string) {
  const bytes = await readFile(join(process.cwd(), "public", path));
  const type = path.endsWith(".png") ? "png" : "jpeg";
  return "data:image/" + type + ";base64," + bytes.toString("base64");
}

export default async function FridaysPreview() {
  const portraits = await Promise.all(fridaySeries.speakers.map(async (speaker) => ({
    name: speaker.name,
    src: await asset(speaker.image),
  })));
  const logo = await asset("ai-at-uk-incubator-logo.png");
  const split = Math.ceil(portraits.length / 2);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", background: "#070b12", color: "#fff", borderTop: "10px solid #2868dc" }}>
      <div style={{ width: 1080, display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 36 }}>
        <img alt="" width={210} height={86} src={logo} />
        <div style={{ color: "#a8caff", fontSize: 31 }}>Spring 2027 Speaker Series</div>
      </div>
      <div style={{ display: "flex", fontSize: 72, fontWeight: 700, letterSpacing: -3, marginTop: 10, marginBottom: 24 }}>
        Who’s using AI at UK?
      </div>
      {[portraits.slice(0, split), portraits.slice(split)].map((row, index) => (
        <div key={index} style={{ display: "flex", marginBottom: 10 }}>
          {row.map((person) => (
            <img key={person.name} alt={person.name} width={140} height={140} src={person.src} style={{ margin: "0 5px", objectFit: "cover" }} />
          ))}
        </div>
      ))}
      <div style={{ display: "flex", color: "#c7deff", marginTop: 15, fontSize: 29 }}>
        Fridays · Noon–12:50 p.m. Eastern · Microsoft Teams
      </div>
    </div>,
    size,
  );
}
