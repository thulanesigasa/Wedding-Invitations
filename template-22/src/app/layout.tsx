import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Heritage & Home | Amara and Elias',description:'A textile-inspired invitation to celebrate Amara and Elias on 24 April 2027 in Stellenbosch.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
