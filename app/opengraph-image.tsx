import { ImageResponse } from "next/og";
import { LOGO_PATH } from "@/lib/logo-path";

export const alt = "Cryptic. Digital experiences. Intelligent solutions.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 80, padding: 90, background: "#050505", color: "#dedbd7" }}>
        <svg width="275" height="320" viewBox="0 0 566 658"><path d={LOGO_PATH} fill="#dedbd7" /></svg>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 68, lineHeight: 1.1, letterSpacing: -2 }}>
          <div>Digital experiences.</div>
          <div>Intelligent solutions.</div>
          <div style={{ marginTop: 36, fontSize: 32, letterSpacing: 0, color: "#a8a49f" }}>cryptic.technology</div>
        </div>
      </div>
    ),
    size,
  );
}
