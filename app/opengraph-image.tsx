
import { ImageResponse } from "next/og";

export const alt =
  "Manoj Khatri | Software Engineering, Data & AI/ML";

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
          justifyContent: "center",
          backgroundColor: "#09090b",
          color: "#ffffff",
          padding: "65px 80px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "sans-serif",
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            width: 650,
            height: 650,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #312e81 0%, transparent 70%)",
            right: -200,
            top: -180,
            opacity: 0.8,
          }}
        />

        <div
          style={{
            display: "flex",
            position: "absolute",
            width: 450,
            height: 450,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #581c87 0%, transparent 70%)",
            left: -180,
            bottom: -250,
            opacity: 0.6,
          }}
        />

        {/* Branding */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 38,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 76,
              height: 76,
              borderRadius: 20,
              background:
                "linear-gradient(135deg, #2563eb, #9333ea)",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            MK
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 20,
              color: "#a1a1aa",
              letterSpacing: 4,
              fontWeight: 600,
            }}
          >
            DEVELOPER PORTFOLIO
          </div>
        </div>

        {/* Main name */}
        <div
          style={{
            display: "flex",
            fontSize: 82,
            fontWeight: 800,
            letterSpacing: -4,
            lineHeight: 1.1,
          }}
        >
          Manoj Khatri
        </div>

        {/* Career interests */}
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 600,
            color: "#a78bfa",
            marginTop: 22,
          }}
        >
          Software Engineering · Data · AI/ML
        </div>

        {/* Education */}
        <div
          style={{
            display: "flex",
            fontSize: 23,
            color: "#d4d4d8",
            marginTop: 22,
          }}
        >
          Computer Science | The University of Akron
        </div>

        {/* Portfolio categories */}
        <div
          style={{
            display: "flex",
            gap: 14,
            marginTop: 35,
          }}
        >
          {[
            "Projects",
            "Experience",
            "Technical Skills",
          ].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                padding: "12px 20px",
                borderRadius: 12,
                border: "1px solid #3f3f46",
                backgroundColor: "#18181b",
                color: "#e4e4e7",
                fontSize: 19,
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "absolute",
            bottom: 45,
            left: 80,
            right: 80,
            borderTop: "1px solid #27272a",
            paddingTop: 22,
            color: "#a1a1aa",
            fontSize: 18,
          }}
        >
          <div style={{ display: "flex" }}>
            manojkhatri-portfolio.vercel.app
          </div>

          <div
            style={{
              display: "flex",
              color: "#60a5fa",
            }}
          >
            Always Learning. Always Building.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
