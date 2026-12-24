import type { Metadata } from 'next';
import GardenLetter from '@/features/garden-letter/GardenLetter';

export const metadata: Metadata={
 title:'Amara & Daniel — The Garden Letter',
 description:'Join Amara and Daniel for a garden wedding celebration in Cape Town.',
 openGraph:{title:'The Garden Letter',description:'An intimate botanical wedding invitation, with warm ivory and olive.'}
};
export default function TemplateOnePage(){return <GardenLetter/>;}
