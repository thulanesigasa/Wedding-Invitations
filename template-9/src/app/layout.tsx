import type { Metadata } from 'next';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/dm-sans';
import './globals.css';
export const metadata:Metadata={title:'The Velvet Evening | Amara & Julian',description:'A candlelit wedding at the theatre. Celebrate with Amara and Julian on 23 October 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
