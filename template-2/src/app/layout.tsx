import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/manrope';
import '@fontsource-variable/newsreader';
import './globals.css';

export const metadata: Metadata = {
 title: 'Nia & Luca | Coastal Vows',
 description: 'An ocean-side celebration with Nia and Luca in Hermanus.',
 openGraph: { title: 'Coastal Vows — Nia & Luca', description:'A wedding invitation inspired by the South African coast.', type:'website' },
 robots: { index: true, follow: true },
};
export const viewport: Viewport = {width:'device-width',initialScale:1};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="en"><body>{children}</body></html>;}
