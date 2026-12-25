export type CameraStop = { name:string; eye:readonly [number,number,number]; target:readonly [number,number,number]; };
export const stops:readonly CameraStop[] = [
 {name:'The horizon',eye:[-22,12,31],target:[4,2,-6]},
 {name:'The shoreline',eye:[-9,5.5,16],target:[6,2.2,-7]},
 {name:'The Tide House',eye:[14.9,6.5,-3.2],target:[6.4,4.0,-5.4]},
];
export function clamp(n:number,min:number,max:number){return Math.min(max,Math.max(min,n));}
export function smoothStep(n:number){n=clamp(n,0,1);return n*n*(3-2*n);}
export function coastX(z:number){return 1.7+1.25*Math.sin(z*.105)+.7*Math.cos(z*.25);}
export function groundY(x:number,z:number){
 const u=x-coastX(z);
 return -.52+3.6*smoothStep((u-.3)/4.8)+.2*Math.sin(z*.26)*smoothStep((u-10)/4);
}
export function blendPosition(progress:number, key:'eye'|'target'){
 const p=clamp(progress,0,stops.length-1),a=Math.floor(p),b=Math.min(a+1,stops.length-1),t=smoothStep(p-a);
 return stops[a][key].map((n,i)=>n+(stops[b][key][i]-n)*t) as [number,number,number];
}
export function journeyProgress(anchors:readonly number[],viewportMid:number){
 if(anchors.length<2||viewportMid<=anchors[0])return 0;
 for(let i=1;i<anchors.length;i++)if(viewportMid<anchors[i])return i-1+clamp((viewportMid-anchors[i-1])/Math.max(1,anchors[i]-anchors[i-1]),0,1);
 return anchors.length-1;
}
