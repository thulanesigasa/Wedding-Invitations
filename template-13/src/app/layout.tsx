import type {Metadata} from 'next';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/dm-sans';
import './globals.css';
export const metadata:Metadata={title:'Country Table | Amara & Theo',description:'A countryside wedding invitation for Amara and Theo, 16 October 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}