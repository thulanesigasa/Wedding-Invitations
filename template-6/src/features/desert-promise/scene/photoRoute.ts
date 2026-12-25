/** Four real photographs; position and transitions share one reversible scroll coordinate. */
export type Shot = 0 | 1 | 2 | 3;
const unit = (v:number) => Math.max(0,Math.min(1,v));
function ease(t:number){const x=unit(t);return x*x*(3-2*x)}
export function photoRoute(progress:number){
 const p=unit(Number.isFinite(progress)?progress:0);
 // Aerial sand relief bridges the panorama and the macro rings, then a lens-shaped
 // reveal carries the ring's circular form into the real wedding aisle.
 const boundaries=[{start:.16,end:.29},{start:.32,end:.43},{start:.65,end:.83}];
 let shot:Shot=0;
 for(let i=0;i<boundaries.length;i++){
  const b=boundaries[i];
  if(p>=b.start&&p<b.end)return {from:i as Shot,to:(i+1) as Shot,mix:ease((p-b.start)/(b.end-b.start)),progress:p};
  if(p>=b.end)shot=(i+1) as Shot;
 }
 return {from:shot,to:shot,mix:0,progress:p};
}
const intervals=[[0,.29],[.16,.43],[.32,.83],[.65,1]] as const;
export function shotTime(shot:Shot,p:number){const [start,end]=intervals[shot];return unit((p-start)/(end-start))}
const g=(x:number,y:number,cx:number,cy:number,sx:number,sy:number)=>Math.exp(-(((x-cx)/sx)**2)-((y-cy)/sy)**2);
/** Authored photographic depth relief, not an inferred reconstruction of the real venue. */
export function depthAt(shot:Shot,u:number,v:number){
 const ground=Math.max(0,1-v);
 switch(shot){
 case 0: return .09+.86*ground**3+.42*g(u,v,.49,.47,.33,.17)+.22*g(u,v,.53,.14,.5,.15);
 case 1: return .21+.55*g(u,v,.59,.49,.18,.5)+.29*ground+.09*Math.sin(v*Math.PI*2.5);
 // Keep the ring pair on a nearly planar foreground shelf so gold bands stay true.
 case 2: return .14+.66*g(u,v,.54,.51,.33,.29)+.58*ground**2;
 case 3: return .10+.79*ground**2+.45*g(u,v,.5,.48,.14,.31)+.22*g(u,v,.09,.23,.17,.30)+.22*g(u,v,.91,.23,.17,.30);
 }
}
