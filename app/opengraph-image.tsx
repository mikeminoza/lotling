import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { cacheLife } from 'next/cache';
import { ImageResponse } from 'next/og';

export const alt = 'Lotling: find your leaks, keep more of what you make';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The mascot picture, read once and kept, so the image can be made at build time instead of per request. */
async function mascotDataUrl() {
  'use cache';
  cacheLife('max');
  const mascot = await readFile(join(process.cwd(), 'public/mascot/hero-happy.svg'));
  return `data:image/svg+xml;base64,${mascot.toString('base64')}`;
}

/** The link preview: the waving mascot beside the tagline, on the visor green. */
export default async function Image() {
  const src = await mascotDataUrl();
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '0 80px',
          gap: 40,
          background: 'radial-gradient(900px 600px at 80% 30%, rgba(47,210,127,0.22), transparent 60%), linear-gradient(180deg, #03150E, #0B0B0C)',
          color: '#F4F4F5',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ fontSize: 34, color: '#8D8D94', marginBottom: 24 }}>Lotling</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Find your leaks.</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: '#2FD27F' }}>Keep more of what you make.</div>
          <div style={{ fontSize: 30, color: '#8D8D94', marginTop: 32 }}>A trading journal that levels up on discipline.</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse draws plain img elements */}
        <img src={src} width={300} height={470} alt="" />
      </div>
    ),
    size,
  );
}
