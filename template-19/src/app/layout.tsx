import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Mediterranean Terrace | Sofia & Matteo',description:'Join Sofia and Matteo for a sunlit wedding on the Amalfi Coast, 18 September 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
