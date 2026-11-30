import { ImageResponse } from "next/og";
import profile from "@/data/profile.json";

export const alt = `${profile.displayName} | ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #101012 0%, #08080a 55%, #121417 100%)",
          color: "#f4f4f5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                background: "#f4f4f5",
                color: "#0a0a0b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
              }}
            >
              {profile.initials}
            </div>
            <div style={{ fontSize: "20px", letterSpacing: "5px", color: "#a1a1aa" }}>
              PORTFOLIO
            </div>
          </div>
          <div style={{ fontSize: "20px", color: "#a1a1aa" }}>nickolaide-portfolio.vercel.app</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "76px", lineHeight: 1.05, letterSpacing: "-2px" }}>
            {profile.displayName}
          </div>
          <div style={{ fontSize: "32px", color: "#a1a1aa", marginTop: "18px" }}>
            {profile.headline}
          </div>
          <div style={{ display: "flex", gap: "12px", marginTop: "40px" }}>
            {profile.stack.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  fontSize: "24px",
                  color: "#e4e4e7",
                  border: "1px solid rgba(255,255,255,0.22)",
                  borderRadius: "999px",
                  padding: "10px 24px",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "26px",
            fontSize: "20px",
            color: "#a1a1aa",
          }}
        >
          <div style={{ display: "flex" }}>{profile.githubHandle}</div>
          <div style={{ display: "flex" }}>{profile.location}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
