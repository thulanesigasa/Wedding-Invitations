import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/archivo/standard.css';
import '@fontsource-variable/dm-sans';
import './globals.css';

export const metadata: Metadata = {
  title: 'Leila & Sizwe | The City Ceremony',
  description: 'Join Leila and Sizwe for a city-centre celebration in Johannesburg.',
  openGraph: { title: 'The City Ceremony — Leila & Sizwe', description: 'A wedding celebration in the heart of Johannesburg.', type: 'website' },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f7f4eb' };
export default function Layout({children}: {children: ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
