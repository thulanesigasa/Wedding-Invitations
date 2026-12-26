import type {Metadata} from 'next';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/dm-sans';
import './globals.css';
export const metadata:Metadata={title:'Little White Chapel | Elise & Noah',description:'Celebrate Elise and Noah in a little white chapel on 15 May 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
