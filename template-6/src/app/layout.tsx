import type {Metadata,Viewport} from 'next';
import type {ReactNode} from 'react';
import '@fontsource/italiana/latin-400.css';
import '@fontsource-variable/urbanist';
import './globals.css';
export const metadata:Metadata={title:'Amara & Elias | Desert Promise',description:'Join us in the Namib Desert for a wedding under the open sky.',openGraph:{title:'Desert Promise — Amara & Elias',description:'A quiet celebration beneath the Namib sky.',type:'website'},robots:{index:true,follow:true}};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#f4e8d4'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
