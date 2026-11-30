import { ImageResponse } from 'next/og';

/** Home-screen icon for iPhone and iPad (180×180 PNG). */
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1d4e6f',
        }}
      >
        <svg width="120" height="120" viewBox="0 0 64 64">
          <rect x="28" y="4" width="8" height="18" fill="#f6e3b4" />
          <path d="M10 34 L32 18 L54 34 Z" fill="#f6e3b4" />
          <rect x="14" y="34" width="36" height="26" fill="#ffffff" />
          <rect x="28" y="44" width="8" height="16" fill="#1d4e6f" />
        </svg>
      </div>
    ),
    size,
  );
}
