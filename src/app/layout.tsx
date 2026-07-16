import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AuraPlanner - Kreativ Mahsuldorlik Va Daily Planner',
  description: 'Zamonoviy, gamifikasiyalangan va interaktiv daily planner. Rejalaringizni sudrab boshqaring, darajangizni (XP) oshiring, yutuqlar (badges) toʻplang va AI murabbiy bilan mahsuldorlikni tahlil qiling.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body className="antialiased">{children}</body>
    </html>
  );
}
