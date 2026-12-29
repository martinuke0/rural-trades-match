import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rural Trades Match',
  description: 'Jobs for skilled trades in high-shortage US markets',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
