import type { Metadata, Viewport } from 'next';
import './globals.css';
import BottomNav from '@/components/layout/BottomNav';

export const metadata: Metadata = {
  title: 'Instagram',
  description: 'Instagram',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[var(--ig-bg)] text-[var(--ig-text-primary)] min-h-dvh">
        <main className="max-w-[935px] mx-auto pb-[60px]">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
