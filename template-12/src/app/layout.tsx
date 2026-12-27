import type {Metadata} from 'next';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/dm-sans';
import './globals.css';
export const metadata:Metadata={title:'Art Deco Soirée | Nandi & Julian',description:'A black and gold evening celebration in Cape Town, Saturday 27 November 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
