import type {Metadata} from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/cormorant-garamond';
import './globals.css';
export const metadata:Metadata={title:'Modern Monogram | Elena & Samuel',description:'An invitation impressed into paper, 18 September 2027, Pretoria.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
