import type {Metadata,Viewport} from 'next';
import type {ReactNode} from 'react';
import '@fontsource/libre-caslon-display/latin-400.css';
import '@fontsource-variable/gantari';
import './globals.css';
export const metadata: Metadata = {
 title:'Elena & James | A Classic Affair',
 description:'The honour of your presence is requested at Elena and James’s wedding in the Franschhoek valley.',
 openGraph:{title:'A Classic Affair — Elena & James',description:'A formal wedding celebration in Franschhoek.',type:'website'},
 robots:{index:true,follow:true}
};
export const viewport: Viewport={width:'device-width',initialScale:1,themeColor:'#182b3d'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
