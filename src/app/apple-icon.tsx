import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090B",
          borderRadius: 40,
        }}
      >
        <svg width="120" height="120" viewBox="0 0 64 64" fill="none">
          <path
            d="M32 13C23.5 13 17 24.5 17 35.5C17 44.5 23.5 51 32 51C40.5 51 47 44.5 47 35.5C47 24.5 40.5 13 32 13Z"
            fill="#FAFAFA"
          />
          <path
            d="M27.5 13.8C28.2 10.6 30.2 9 32 9C33.8 9 35.8 10.6 36.5 13.8"
            fill="#FF5500"
          />
          <circle cx="32" cy="34" r="5" fill="#09090B" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
