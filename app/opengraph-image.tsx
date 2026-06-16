import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'LinkedLingo — Google Translate for Corporate BS';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#F3F2EF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 24,
            padding: 40,
          }}
        >
          <div
            style={{
              backgroundColor: '#fff',
              borderRadius: 16,
              padding: 32,
              border: '3px solid #057642',
              width: 480,
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: '#057642', marginBottom: 12 }}>
              REALITY
            </p>
            <p style={{ fontSize: 28, color: '#191919', lineHeight: 1.4 }}>
              &quot;I got fired&quot;
            </p>
          </div>
          <div
            style={{
              backgroundColor: '#fff',
              borderRadius: 16,
              padding: 32,
              border: '3px solid #0077B5',
              width: 480,
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: '#0077B5', marginBottom: 12 }}>
              LINKEDIN
            </p>
            <p style={{ fontSize: 22, color: '#191919', lineHeight: 1.4 }}>
              &quot;I&apos;m thrilled to announce a new chapter!&quot;
            </p>
          </div>
        </div>
        <p
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: '#0077B5',
            marginTop: 32,
          }}
        >
          LinkedLingo
        </p>
        <p style={{ fontSize: 20, color: '#666666', marginTop: 8 }}>
          Google Translate for Corporate BS
        </p>
      </div>
    ),
    { ...size }
  );
}
