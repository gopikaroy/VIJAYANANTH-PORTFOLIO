import { ImageResponse } from "next/og";
import { siteContent } from "@/content/data";

export const alt = `${siteContent.brand.mark} — ${siteContent.brand.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background:
            "radial-gradient(circle at 80% 35%, rgba(225,6,0,0.45) 0%, rgba(10,5,5,1) 52%, rgba(5,5,5,1) 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          border: "2px solid rgba(255,42,42,0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "20px",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#ff6a00",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "999px",
              background: "#ff2a2a",
            }}
          />
          {siteContent.brand.eyebrow}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "108px",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.92,
              display: "flex",
              alignItems: "baseline",
            }}
          >
            {siteContent.brand.firstName}
            <span style={{ color: "#e10600" }}>.</span>
          </div>
          <div style={{ fontSize: "34px", color: "#d4d4d4", fontWeight: 500 }}>
            {siteContent.brand.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#a3a3a3",
          }}
        >
          <span>{siteContent.brand.location}</span>
          <span style={{ color: "#ff2a2a" }}>{siteContent.brand.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
