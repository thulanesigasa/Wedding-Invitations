export type PhotoStop={name:string;photo:string;depth:string;aspect:number;focus:readonly [number,number];credit:string;caption:string;};
const assets='/templates/coastal-vows/';
/** Real photographs, with authored focal points in texture UV coordinates. */
export const stops:readonly PhotoStop[]=[
 {name:'The horizon',photo:assets+'horizon.webp',depth:assets+'horizon-depth.webp',aspect:4/3,focus:[.50,.50],credit:'Ros NL',caption:'Hermanus coastline'},
 {name:'The shoreline',photo:assets+'shore.webp',depth:assets+'shore-depth.webp',aspect:1.5,focus:[.49,.43],credit:'Marcio Norris',caption:'Wedding bands, detail'},
 {name:'The Tide House',photo:assets+'terrace.webp',depth:assets+'terrace-depth.webp',aspect:2/3,focus:[.50,.55],credit:'Luiz Lorencetti',caption:'Ceremony inspiration'},
];
export function clamp(n:number,min:number,max:number){return Math.min(max,Math.max(min,n));}
export function smoothStep(n:number){n=clamp(n,0,1);return n*n*(3-2*n);}
export function journeyProgress(anchors:readonly number[],viewportMid:number){
 if(anchors.length<2||viewportMid<=anchors[0])return 0;
 for(let i=1;i<anchors.length;i++)if(viewportMid<anchors[i])return i-1+clamp((viewportMid-anchors[i-1])/Math.max(1,anchors[i]-anchors[i-1]),0,1);
 return anchors.length-1;
}
/** Cover the screen without stretching an original photograph. Keep its intended detail centred. */
export function photoCrop(imageAspect:number,viewportAspect:number,focus:readonly [number,number]){
 const x=Math.min(1,viewportAspect/imageAspect),y=Math.min(1,imageAspect/viewportAspect);
 return {scale:[x,y] as const,center:[clamp(focus[0],x/2,1-x/2),clamp(focus[1],y/2,1-y/2)] as const};
}
/** A spatial lens pulls from the current print and settles into the next, in both directions. */
export function lensFrame(progress:number,angle:number){
 const p=clamp(progress,0,stops.length-1),from=Math.floor(p),to=Math.min(from+1,stops.length-1),fraction=p-from;
 const lift=Math.sin(Math.PI*fraction),orbit=clamp(angle,-.36,.36);
 return {from,to,reveal:from===to?0:smoothStep((fraction-.1)/.8),eye:[orbit*.68+.10*Math.sin(p*Math.PI),.055*lift,3.1-.26*lift] as const,target:[orbit*.12,0,0] as const};
}
