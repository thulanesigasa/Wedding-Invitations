import type { Metadata } from 'next';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/dm-sans';
import './globals.css';
export const metadata:Metadata={title:'Tropical Union | Amara & Luca',description:'A garden wedding in the subtropical coast of KwaZulu-Natal, 6 November 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
