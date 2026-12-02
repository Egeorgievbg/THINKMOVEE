import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Think Move — шахматна академия в Плевен и онлайн";
export const size = { width: 1200, height: 630 };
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
          background: "linear-gradient(135deg, #13252b 0%, #18373e 100%)",
          color: "#f7f4ed",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "#8fb9a8",
              color: "#13252b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            TM
          </div>
          <div style={{ fontSize: "30px", letterSpacing: "0.08em", fontWeight: 700 }}>
            THINK MOVE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "24px",
              color: "#8fb9a8",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
            }}
          >
            Шахматна академия · Плевен + онлайн
          </div>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.1 }}>
            По-силна игра. По-уверено мислене.
          </div>
          <div style={{ fontSize: "28px", color: "rgba(247, 244, 237, 0.85)" }}>
            Пробна оценка, подходяща програма и ясен план за развитие за деца и възрастни.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(247, 244, 237, 0.2)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#dcebe4",
          }}
        >
          <span>пл. „Възраждане“ 7, Плевен · Онлайн в цяла България</span>
          <span style={{ color: "#e6a744", fontWeight: 700 }}>thinkmove.bg</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
