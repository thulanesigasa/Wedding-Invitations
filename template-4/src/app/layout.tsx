import type {Metadata,Viewport} from 'next';
import type {ReactNode} from 'react';
import '@fontsource-variable/bodoni-moda';
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
export const metadata: Metadata = {
 title:'Mila & Daniel | Golden Hour',
 description:'Join Mila and Daniel for an intimate sunset wedding celebration in Stellenbosch.',
 openGraph:{title:'Golden Hour — Mila & Daniel',description:'A warm wedding celebration in the Stellenbosch valley.',type:'website'},
 robots:{index:true,follow:true}
};
export const viewport: Viewport={width:'device-width',initialScale:1,themeColor:'#f8e7d8'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
