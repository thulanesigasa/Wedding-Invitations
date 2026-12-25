export const scenes = [
 {name:'The skyline',line:'The city that brought us together',photo:'photo-skyline.webp',description:'The real Johannesburg skyline at sunset'},
 {name:'Braamfontein',line:'Follow the streets we call home',photo:'photo-street.webp',description:'De Korte Street in Braamfontein, Johannesburg'},
 {name:'Foundry Hall',line:'An industrial setting for our celebration',photo:'photo-facade.webp',description:'Illustrative renovated historic industrial brick architecture'},
 {name:'Take your seat',line:'Our ceremony begins at 16:30',photo:'photo-hall.webp',description:'Illustrative wedding aisle, exposed brick and timber beams'},
 {name:'The promise',line:'All roads led to this moment',photo:'photo-rings.webp',description:'Two real gold wedding bands on textured stone'},
] as const;
export const photoRoot='/templates/city-ceremony/';
export function clamp(value:number,min=0,max=1){return Math.min(max,Math.max(min,value))}
export function smoothstep(t:number){const x=clamp(t);return x*x*(3-2*x)}
export function chapterFor(progress:number){return Math.round(clamp(progress)*(scenes.length-1))}
/** One continuous physical lens moves inward as two photographs overlap in a match-cut. */
export function photoFrame(progress:number){
 const p=clamp(progress)*(scenes.length-1);
 const from=Math.min(scenes.length-2,Math.floor(p));
 const phase=p-from;
 const mix=smoothstep((phase-.12)/.76);
 const push=phase===0||phase===1?0:Math.sin(Math.PI*phase);
 return {from,to:from+1,mix,distance:5.15-.52*push,x:push===0?0:Math.sin(clamp(progress)*Math.PI*2)*.105*push};
}
