import React from 'react';
import type { Metadata, Viewport } from 'next';
import { DM_Serif_Display, Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/tailwind.css';

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Eco Global Energies — Premium Eco Briquettes, Delivered Locally',
  description:
    'Shop premium eco-friendly Eco Premium Briquettes for home and business. Burns longer, cleaner. Local pickup and delivery available.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
  openGraph: {
    title: 'Eco Global Energies — Premium Eco Briquettes',
    description: 'Premium Eco Premium Briquettes for homes & businesses. Local delivery.',
    images: [{ url: '/assets/images/20250913_1740_3D_Logo_on_Glass_remix_01k51r664mey8skrpbgbqmysav-1778828593356.png', width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSerifDisplay.variable} ${plusJakartaSans.variable}`}>
      <body className={plusJakartaSans.className}>
        {children}

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fbriquettes7053back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.18" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" /></body>
    </html>
  );
}