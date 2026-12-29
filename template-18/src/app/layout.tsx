import type {Metadata} from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/cormorant-garamond';
import './globals.css';
export const metadata:Metadata={title:'A Night in Paris | Camille & Julien',description:'An invitation to celebrate Camille and Julien beside the Seine, 9 October 2027.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
