import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'The Vinyl Invitation | Maya & Julian',description:'A wedding invitation for Maya and Julian, 23 October 2027, Woodstock, Cape Town.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
