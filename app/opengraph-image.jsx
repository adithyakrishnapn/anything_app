import { ImageResponse } from 'next/og';

export const alt = 'Anything Ventures — software for businesses and founders';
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
                    justifyContent: 'center',
                    padding: '80px',
                    background: '#101828',
                    color: '#ffffff'
                }}
            >
                <div style={{ fontSize: 32, color: '#98a2b3' }}>ANYTHING VENTURES</div>
                <div style={{ marginTop: 32, fontSize: 72, fontWeight: 700 }}>
                    Software built around your business.
                </div>
                <div style={{ marginTop: 28, fontSize: 30, color: '#d0d5dd' }}>
                    Custom systems · SaaS products · Web applications
                </div>
            </div>
        ),
        size
    );
}
