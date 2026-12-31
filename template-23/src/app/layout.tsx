import type {Metadata} from 'next';import './globals.css';
export const metadata:Metadata={title:'Lakeside Letters | Amara & Elias',description:'A personal invitation to a quiet wedding beside the lake, 25 September 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
