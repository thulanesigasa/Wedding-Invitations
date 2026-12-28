import type {Metadata} from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/cormorant-garamond';
import './globals.css';
export const metadata:Metadata={title:'The Wedding Gazette | Clara & Miles',description:'A special edition wedding invitation, 16 October 2027, Cape Town.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
