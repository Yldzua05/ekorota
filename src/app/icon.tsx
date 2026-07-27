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
          color: "#0b1720",
          display: "flex",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 50,
          fontWeight: 900,
          height: "100%",
          justifyContent: "center",
          letterSpacing: "-0.12em",
          paddingRight: 5,
          width: "100%",
        }}
      >
        R
      </div>
    ),
    size,
  );
}
