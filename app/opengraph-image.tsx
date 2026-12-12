import { ImageResponse } from "next/og";

export const alt =
  "ResitVibe — 9:16 Thermal Receipt Generator for Instagram Stories";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const BARCODE_BARS = [
  { x: 0, w: 4 },
  { x: 8, w: 2 },
  { x: 14, w: 6 },
  { x: 24, w: 2 },
  { x: 30, w: 4 },
  { x: 40, w: 6 },
  { x: 50, w: 2 },
  { x: 56, w: 4 },
  { x: 64, w: 2 },
  { x: 70, w: 6 },
  { x: 82, w: 4 },
  { x: 90, w: 2 },
  { x: 96, w: 6 },
  { x: 108, w: 2 },
  { x: 114, w: 4 },
  { x: 124, w: 6 },
  { x: 134, w: 2 },
  { x: 140, w: 4 },
  { x: 150, w: 4 },
  { x: 158, w: 6 },
  { x: 168, w: 2 },
  { x: 174, w: 4 },
  { x: 184, w: 6 },
  { x: 194, w: 2 },
  { x: 200, w: 4 },
  { x: 208, w: 2 },
  { x: 214, w: 4 },
];

function buildZigZagPoints(width: number, height: number, toothWidth: number, top: boolean): string {
  const points: string[] = [];
  if (top) {
    points.push(`0,${height}`);
    for (let x = 0; x < width; x += toothWidth) {
      const mid = Math.min(width, x + toothWidth / 2);
      const end = Math.min(width, x + toothWidth);
      points.push(`${mid},0`);
      points.push(`${end},${height}`);
    }
  } else {
    points.push("0,0");
    for (let x = 0; x < width; x += toothWidth) {
      const mid = Math.min(width, x + toothWidth / 2);
      const end = Math.min(width, x + toothWidth);
      points.push(`${mid},${height}`);
      points.push(`${end},0`);
    }
  }
  return points.join(" ");
}

export default function OpenGraphImage() {
  const topTeeth = buildZigZagPoints(420, 12, 20, true);
  const bottomTeeth = buildZigZagPoints(420, 12, 20, false);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #f5f4f0 0%, #e7e4da 100%)",
          padding: "56px 72px",
          color: "#141413",
          fontFamily: "monospace",
        }}
      >
        {/* Left Editorial Brand Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 580,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              border: "2px solid #141413",
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
              background: "#fcfbf7",
            }}
          >
            9:16 STORY RECEIPT MAKER
          </div>

          <div
            style={{
              marginTop: 28,
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1,
            }}
          >
            ResitVibe
          </div>

          <div
            style={{
              marginTop: 22,
              fontSize: 26,
              lineHeight: 1.45,
              color: "#4a4943",
            }}
          >
            Turn your daily habits, 2026 audit, or 2 Friends compatibility into
            crisp thermal receipt cards for Instagram Stories.
          </div>

          <div
            style={{
              display: "flex",
              gap: 14,
              marginTop: 34,
            }}
          >
            {["100% CLIENT-SIDE", "INSTANT PNG", "NO LOGIN"].map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  background: "#141413",
                  color: "#fcfbf7",
                  borderRadius: 10,
                  padding: "10px 16px",
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 2,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Right Crisp Thermal Receipt Banner Card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 420,
            filter: "drop-shadow(0 20px 30px rgba(20, 20, 19, 0.16))",
          }}
        >
          {/* Serrated Top Edge */}
          <svg
            width="420"
            height="12"
            viewBox="0 0 420 12"
            style={{ display: "flex" }}
          >
            <polygon points={topTeeth} fill="#fcfbf7" />
          </svg>

          {/* Receipt Body */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              background: "#fcfbf7",
              padding: "26px 28px",
              color: "#161616",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                borderBottom: "2px dashed rgba(22, 22, 22, 0.28)",
                paddingBottom: 16,
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  letterSpacing: 3,
                  color: "#575651",
                }}
              >
                ORD #RV-2026 • POS-01
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: 2,
                  textAlign: "center",
                }}
              >
                ICED MATCHA MONARCH
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                paddingTop: 18,
                paddingBottom: 18,
                borderBottom: "2px dashed rgba(22, 22, 22, 0.28)",
                fontSize: 17,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>1x Ceremonial Oat Matcha</span>
                <span>$8.25</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>1x 1 AM Cart Dopamine</span>
                <span>$14.50</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: "#575651",
                }}
              >
                <span>Emotional Tax</span>
                <span>$4.50</span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                paddingTop: 14,
                paddingBottom: 14,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              <span>TOTAL CHARGE</span>
              <span>$27.25</span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                borderTop: "2px dashed rgba(22, 22, 22, 0.28)",
                paddingTop: 18,
              }}
            >
              <svg width="218" height="36" viewBox="0 0 218 36">
                {BARCODE_BARS.map((bar) => (
                  <rect
                    key={bar.x}
                    x={bar.x}
                    y={0}
                    width={bar.w}
                    height={36}
                    fill="#161616"
                  />
                ))}
              </svg>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 13,
                  letterSpacing: 2,
                  color: "#575651",
                }}
              >
                RESITVIBE.APP • 9:16 STORY
              </div>
            </div>
          </div>

          {/* Serrated Bottom Edge */}
          <svg
            width="420"
            height="12"
            viewBox="0 0 420 12"
            style={{ display: "flex" }}
          >
            <polygon points={bottomTeeth} fill="#fcfbf7" />
          </svg>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
