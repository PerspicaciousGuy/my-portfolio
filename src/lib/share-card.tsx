import { ImageResponse } from "next/og";
import { site } from "@/data/site";

/** The 1200 x 630 link-preview card: white, one hairline frame, the title and the domain. */
export const SHARE_SIZE = { width: 1200, height: 630 };

export type ShareCardInput = { kind: "home" } | { kind: "post" | "project"; eyebrow: string; title: string };

export function shareCard(input: ShareCardInput) {
  const title = input.kind === "home" ? site.name : input.title;
  const eyebrow = input.kind === "home" ? site.role : input.eyebrow;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#ffffff", color: "#15171a", padding: "0 90px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "100%",
            padding: "0 70px",
            borderLeft: "2px solid #e4e6ea",
            borderRight: "2px solid #e4e6ea",
          }}
        >
          <div style={{ display: "flex", fontSize: 30, color: "#2563d9" }}>{eyebrow}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: title.length > 30 ? 60 : 82, lineHeight: 1.1 }}>{title}</div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 28, color: "#5b626c" }}>
            {input.kind === "home" ? "Next.js · Node.js · TypeScript · PostgreSQL" : site.name}
          </div>
          <div style={{ display: "flex", marginTop: 12, fontSize: 28, color: "#5b626c" }}>harshitbishnoi.dev</div>
        </div>
      </div>
    ),
    SHARE_SIZE,
  );
}
