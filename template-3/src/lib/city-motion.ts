export const scenes = [
 {name:'The skyline',line:'The city that brought us together',photo:'photo-rings.webp',printTitle:'The promise',description:'Two real gold wedding bands on textured stone',position:[22,18,33],look:[0,2,-4]},
 {name:'Braamfontein',line:'Follow the streets we call home',photo:'photo-street.webp',printTitle:'De Korte Street',description:'A photograph of De Korte Street in Braamfontein, Johannesburg',position:[-4.8,5.5,15],look:[0,2,-5.7]},
 {name:'Foundry Hall',line:'A seat awaits you on 16 October',photo:'photo-facade.webp',printTitle:'Industrial architecture',description:'A real historic brick warehouse exterior, illustrative of the fictional venue',position:[0,3,-2.1],look:[0,2,-9.7]},
 {name:'Take your seat',line:'Our ceremony begins at 16:30',photo:'photo-hall.webp',printTitle:'The wedding aisle',description:'An actual wedding aisle with black chairs and brick wall, illustrating the atmosphere',position:[.1,1.85,-7.85],look:[0,1.8,-13]},
] as const;
export const photoRoot='/templates/city-ceremony/';
export function clamp(value:number,min=0,max=1){return Math.min(max,Math.max(min,value))}
export function smoothstep(t:number){const x=clamp(t);return x*x*(3-2*x)}
export function chapterFor(progress:number){return Math.round(clamp(progress)*(scenes.length-1))}
export function cameraFrame(progress:number){
 const position=clamp(progress)*(scenes.length-1);
 const from=Math.min(scenes.length-2,Math.floor(position));
 const t=smoothstep(position-from);
 const a=scenes[from],b=scenes[from+1];
 const interpolate=(v:readonly number[],w:readonly number[])=>v.map((x,i)=>t===1?w[i]:x+(w[i]-x)*t) as [number,number,number];
 return {position:interpolate(a.position,b.position),look:interpolate(a.look,b.look)};
}
