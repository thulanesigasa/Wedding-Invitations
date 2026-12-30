import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Winter Assembly | Iris & Rowan',description:'An intimate winter wedding invitation for Iris and Rowan, 17 July 2027, Franschhoek.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
