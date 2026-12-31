import type {Metadata} from 'next';import './globals.css';
export const metadata:Metadata={title:'The Grand Reception | Isabel & Julian',description:'An invitation to celebrate Isabel and Julian in an evening of love, laughter and a grand reception, 9 October 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
