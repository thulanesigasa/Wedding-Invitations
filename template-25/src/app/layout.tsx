import type {Metadata} from 'next';import './globals.css';
export const metadata:Metadata={title:'A Celebration of Colour | Maya & Theo',description:'Join Maya and Theo for a wonderful celebration of colour in Cape Town, 20 November 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
