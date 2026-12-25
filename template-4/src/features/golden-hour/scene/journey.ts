export type Point = readonly [number, number, number];
export type View = { position: Point; target: Point; sunlight: number };
export const scenes = [
 { position: [-12, 10.5, 24], target: [0, 3, -14], sunlight: .1 },
 { position: [1.9, 3.2, 0.5], target: [0, 2.6, -17], sunlight: .28 },
 { position: [5.5, 4.8, -18.6], target: [0, 1.8, -28], sunlight: .88 }
] as const satisfies readonly View[];
export const clamp=(value:number,min=0,max=1)=>Math.max(min,Math.min(max,value));
export const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
export const smoothstep=(t:number)=>{const n=clamp(t);return n*n*(3-2*n)};
function blend(a:Point,b:Point,t:number):Point {
 return [lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
}
export function journeyAt(progress:number):View {
 const p=clamp(progress)*2;const index=p>=1?1:0;const t=smoothstep(p-index);
 const a=scenes[index],b=scenes[index+1];
 return {position:blend(a.position,b.position,t),target:blend(a.target,b.target,t),sunlight:lerp(a.sunlight,b.sunlight,t)};
}
export function scrollProgress(top:number,height:number,viewport:number) {
 return clamp(-top/Math.max(1,height-viewport));
}
export function sunPosition(phase:number):Point {
 const angle=lerp(.95, -.25,clamp(phase));
 return [-28*Math.cos(angle),28*Math.sin(angle)+.5,-36];
}
export function phaseCaption(phase:number){
 if(phase<.42)return {time:'16:00',label:'Ceremony light'};
 if(phase<.72)return {time:'17:30',label:'Sunset toast'};
 return {time:'19:00',label:'Candlelit dinner'};
}
