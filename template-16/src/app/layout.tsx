import type {Metadata} from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/cormorant-garamond';
import './globals.css';
export const metadata:Metadata={title:'Spring in Bloom | Amara & Julian',description:'A garden wedding invitation, 2 October 2027, Stellenbosch.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
