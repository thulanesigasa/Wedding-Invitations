export const clamp = (n:number,min=0,max=1)=>Math.max(min,Math.min(max,n));
export const ease = (x:number)=>{const t=clamp(x);return t*t*(3-2*t)};
export function photographPose(progress:number){
  const p=clamp(progress);
  const chapter=p<.29?0:p<.74?1:2;
  const start=chapter===0?0:chapter===1?.29:.74;
  const end=chapter===0?.29:chapter===1?.74:1;
  const local=clamp((p-start)/(end-start));
  return {chapter,zoom:1.06+Math.sin(Math.PI*local)*.085,drift: (local-.5)*3.2};
}
export function caseAngle(opened:boolean){return opened?-1.85:0;}
