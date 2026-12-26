import type {Metadata} from 'next';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/manrope';
import './globals.css';
export const metadata:Metadata={title:'Elena & Noah | Mountain Weekend',description:'An autumn weekend in the mountains. Celebrate with Elena and Noah on 16 October 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
