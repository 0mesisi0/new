import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '휴가 레이더 · 한국 출발 가족 해외여행 항공권 비교',
  description: '출발 공항과 휴가 기간만 넣으면 여러 항공사의 실제 왕복 항공권을 한국 도착일과 실제 숙박일수 기준으로 비교합니다.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0f5bd8' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
