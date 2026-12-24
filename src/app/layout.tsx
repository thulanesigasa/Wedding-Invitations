import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Wedding Invitations', template: '%s | Wedding Invitations' },
  description: 'A collection of independently designed wedding invitation websites, crafted for meaningful celebrations.',
  openGraph: { title: 'Wedding Invitations', description: 'Explore thoughtfully composed invitation websites for celebrations of every kind.', type: 'website' },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({children}: {children: ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
