import type {Metadata} from 'next';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/public-sans';
import './globals.css';
export const metadata:Metadata={title:'Lena & Noah | Modern Museum',description:'An invitation to celebrate Lena and Noah on 16 October 2027 in Johannesburg.'};
export default function Layout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
