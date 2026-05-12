import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070707",
          color: "#d4a93a",
          fontSize: 38,
          fontWeight: 700,
          letterSpacing: -2,
          fontFamily: "system-ui, sans-serif"
        }}
      >
        AI
      </div>
    ),
    { ...size }
  );
}
