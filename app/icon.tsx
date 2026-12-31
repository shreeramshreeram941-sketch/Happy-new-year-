import { ImageResponse } from 'next/og';

export const size = {
  width: 48,
  height: 48,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #09090B 0%, #1C1917 100%)',
          borderRadius: 10,
          border: '2px solid #F59E0B',
          color: '#FBBF24',
          fontSize: 22,
          fontWeight: 800,
          fontFamily: 'Georgia, serif',
          letterSpacing: '-0.04em',
        }}
      >
        27
      </div>
    ),
    {
      ...size,
    }
  );
}
