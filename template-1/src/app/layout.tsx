import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/dm-sans';
import './globals.css';

export const metadata: Metadata = {
  title: 'Amara & Daniel — The Garden Letter',
  description: 'Join Amara and Daniel for an intimate garden wedding celebration.',
  openGraph: { title: 'The Garden Letter', description: 'An intimate garden wedding invitation, warm ivory and olive.', type: 'website' },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({children}: {children: ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
