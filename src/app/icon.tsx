import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#f5f3ed",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            height: 44,
            position: "relative",
            width: 44,
          }}
        >
          <div
            style={{
              borderBottom: "8px solid #0b1720",
              borderRadius: "0 20px 20px 0",
              borderRight: "8px solid #0b1720",
              borderTop: "8px solid #0b1720",
              height: 22,
              left: 2,
              position: "absolute",
              top: 3,
              width: 37,
            }}
          />
          <div
            style={{
              background: "#0b1720",
              borderRadius: 2,
              height: 27,
              left: 17,
              position: "absolute",
              top: 23,
              transform: "rotate(-45deg)",
              transformOrigin: "top center",
              width: 8,
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
