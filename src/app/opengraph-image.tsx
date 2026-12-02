import { ImageResponse } from "next/og";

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
          background: "linear-gradient(145deg, #0B3A2D 0%, #06261D 100%)",
          color: "#F4F1E8",
          border: "2px solid rgba(227, 169, 75, 0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 30,
            fontWeight: 700,
            color: "#E3A94B",
          }}
        >
          <span>RATUNA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.15,
              color: "#F4F1E8",
            }}
          >
            AI Legal Assistant for Lawyers
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "rgba(244, 241, 232, 0.78)",
              maxWidth: "85%",
            }}
          >
            Legal Research · Case Summarization · Pleading Drafts · Deadline Tracking
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 241, 232, 0.16)",
            paddingTop: "24px",
            fontSize: 22,
            color: "#E3A94B",
          }}
        >
          <span>ratuna.ir</span>
          <span>Draft Support · Built for Legal Professionals</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
