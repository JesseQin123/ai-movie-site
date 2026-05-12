import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Pre-AI Tech Week NYC · 5/30 · SVAIFF NYC Edition";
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
          padding: "72px",
          background:
            "radial-gradient(60% 80% at 70% 20%, rgba(212,169,58,0.20), transparent 65%), radial-gradient(50% 70% at 20% 80%, rgba(0,51,255,0.30), transparent 65%), linear-gradient(180deg, #050505 0%, #0a0a0a 60%, #070707 100%)",
          color: "white",
          fontFamily: "system-ui, sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            letterSpacing: 4,
            color: "#d4a93a",
            textTransform: "uppercase"
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#d4a93a"
            }}
          />
          2026.05.30 · NYC · 13:00–18:00
        </div>

        <div
          style={{
            marginTop: 36,
            fontSize: 124,
            lineHeight: 1.0,
            fontWeight: 700,
            letterSpacing: -4
          }}
        >
          Pre-AI Tech
        </div>
        <div
          style={{
            fontSize: 124,
            lineHeight: 1.0,
            fontWeight: 700,
            letterSpacing: -4,
            display: "flex"
          }}
        >
          Week <span style={{ color: "#d4a93a", marginLeft: 24 }}>NYC.</span>
        </div>

        <div
          style={{
            marginTop: 32,
            fontSize: 28,
            lineHeight: 1.4,
            color: "rgba(255,255,255,0.78)",
            maxWidth: 980
          }}
        >
          纽约 AI 科技周暨硅谷 AI 电影节纽约站新闻发布会
        </div>

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            color: "rgba(255,255,255,0.60)",
            fontSize: 18,
            letterSpacing: 3,
            textTransform: "uppercase"
          }}
        >
          <div>SVAIFF · NYC EDITION</div>
          <div>MEC × Solo Unicorn Club</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
