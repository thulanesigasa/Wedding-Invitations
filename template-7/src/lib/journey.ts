export const clamp=(n:number,min=0,max=1)=>Math.min(max,Math.max(min,n));
export function ease(t:number){return t*t*(3-2*t)}
export type Pose={x:number;y:number;z:number;tx:number;ty:number;tz:number};
const stations:Pose[]=[
 {x:-1.5,y:2.45,z:9.4,tx:.0,ty:1.75,tz:-4},
 {x:1.3,y:2.2,z:3.9,tx:1.35,ty:1.55,tz:-9},
 {x:-.65,y:2.65,z:-4.4,tx:.25,ty:1.8,tz:-15},
 {x:1.1,y:2.25,z:-11.8,tx:1.4,ty:1.5,tz:-22},
 {x:-.2,y:2.4,z:-16.5,tx:1.25,ty:1.7,tz:-27}
];
export function journey(progress:number):Pose{
 const scaled=clamp(Number.isFinite(progress)?progress:0)*(stations.length-1);
 const i=Math.min(stations.length-2,Math.floor(scaled)),t=ease(scaled-i),a=stations[i],b=stations[i+1];
 return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t,tx:a.tx+(b.tx-a.tx)*t,ty:a.ty+(b.ty-a.ty)*t,tz:a.tz+(b.tz-a.tz)*t};
}
