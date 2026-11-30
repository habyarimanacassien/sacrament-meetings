import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

/**
 * The preview image shown when a link to the site is shared (Facebook,
 * WhatsApp, LinkedIn, X, Teams...). Next.js turns this file into a PNG at
 * /opengraph-image and adds the og:image tags to every page.
 */
export const alt = `${site.appName} for the ${site.wardName}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#1d4e6f',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          {/* A simple chapel: steeple, roof, and building */}
          <svg width="96" height="96" viewBox="0 0 64 64">
            <rect x="28" y="4" width="8" height="18" fill="#f6e3b4" />
            <path d="M10 34 L32 18 L54 34 Z" fill="#f6e3b4" />
            <rect x="14" y="34" width="36" height="26" fill="#ffffff" />
            <rect x="28" y="44" width="8" height="16" fill="#1d4e6f" />
          </svg>
          <span style={{ fontSize: 36, color: '#f6e3b4', fontWeight: 600 }}>
            {site.wardName}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
            {site.appName}
          </span>
          <span style={{ fontSize: 34, color: '#e3eef5', lineHeight: 1.4 }}>
            Plan, review, and print sacrament meeting programs.
          </span>
        </div>
      </div>
    ),
    size,
  );
}
