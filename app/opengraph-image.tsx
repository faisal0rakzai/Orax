import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 78px", color: "#172b2a", background: "#ffffff", fontFamily: "Arial, sans-serif", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -92, top: -170, width: 560, height: 760, transform: "rotate(28deg)", border: "1px solid rgba(8,127,91,.18)", boxShadow: "0 0 0 36px rgba(8,127,91,.025), 0 0 0 72px rgba(8,127,91,.025)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 800, letterSpacing: 8 }}>ORAX <span style={{ width: 10, height: 10, background: "#d6ff3f", transform: "rotate(45deg)" }} /></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 900 }}>
          <div style={{ display: "flex", color: "#087f5b", fontSize: 18, fontWeight: 700, letterSpacing: 5, textTransform: "uppercase" }}>Construction · Engineering · Development</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 700, lineHeight: 1.02, letterSpacing: -5 }}>
            <span>BUILDING THE FUTURE.</span><span style={{ color: "#087f5b" }}>ENGINEERING POSSIBILITIES.</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#52635d", fontSize: 18, letterSpacing: 2 }}>ORAX.PROPERTIES <span style={{ width: 58, height: 2, background: "#d6ff3f" }} /></div>
      </div>
    ),
    size,
  );
}
