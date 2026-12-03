import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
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
          background: "#080808",
          border: "2px solid #FF6B00",
          borderRadius: "8px",
          color: "#FF6B00",
          fontSize: 18,
          fontWeight: 900,
          letterSpacing: "-0.04em",
        }}
      >
        K
      </div>
    ),
    { ...size },
  );
}
