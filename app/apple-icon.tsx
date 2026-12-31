import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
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
          background: 'linear-gradient(145deg, #09090B 0%, #271E0C 100%)',
          borderRadius: 36,
          border: '6px solid #F59E0B',
          color: '#FBBF24',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.16em', color: '#FDE68A' }}>
          NEW YEAR
        </div>
        <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.05 }}>27</div>
      </div>
    ),
    {
      ...size,
    }
  );
}
