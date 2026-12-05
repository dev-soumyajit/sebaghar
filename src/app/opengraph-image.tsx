import { ImageResponse } from "next/og";

export const alt = "Sebaghar — 24×7 home health care in Mukundapur, Kolkata";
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
          background: "#0e5a4e",
          color: "#fffdf9",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="84" height="84" viewBox="0 0 48 48" fill="none">
            <path d="M7.5 22.5 24 9l16.5 13.5V37a4 4 0 0 1-4 4h-25a4 4 0 0 1-4-4V22.5Z" stroke="#fffdf9" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M12.5 29h5.8l2.6-5.6 4.4 10.8 3-6.7h7.2" stroke="#f2b796" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M37.6 4.2a5.4 5.4 0 1 0 4.8 7.9 4.3 4.3 0 0 1-4.8-7.9Z" fill="#f2b796" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 54, fontWeight: 600 }}>Sebaghar</span>
            <span style={{ fontSize: 20, letterSpacing: 5, color: "#dcebe4" }}>24×7 HEALTH CARE SERVICES · KOLKATA</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 74, lineHeight: 1.05, maxWidth: 950 }}>
            Nurses, attendants &amp; ICU care at home — day and night.
          </span>
          <span style={{ marginTop: 28, fontSize: 28, color: "#f2b796" }}>
            Mukundapur · Ajoy Nagar · Kalikapur · Santoshpur · Garia
          </span>
        </div>
      </div>
    ),
    size,
  );
}
