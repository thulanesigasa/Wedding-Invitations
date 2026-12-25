export type JourneyPose = {
  offset: number;
  cameraX: number;
  cameraY: number;
  cameraZ: number;
  boxY: number;
  lid: number;
  ringLift: number;
  ringTurn: number;
  light: number;
};
export const clamp = (n:number,min=0,max=1)=>Math.max(min,Math.min(max,n));
export const ease = (x:number)=>{const t=clamp(x);return t*t*(3-2*t)};
/** The rings rise only after the hinge is safely beyond the case opening. */
export function clearRingLift(lift:number,lid:number){
  const clearance=ease((Math.abs(lid)-.72)/.9);
  return Math.min(lift,.62)*clearance+Math.max(0,lift-.62);
}
const blend=(a:number,b:number,t:number)=>a+(b-a)*t;
export function journeyPose(progress:number, opened:boolean, mobile=false):JourneyPose {
  const p=clamp(progress);
  const passage=ease(p/.5);
  const finale=ease((p-.5)/.5);
  const exposed=opened?1:ease(p/.22);
  return {
    offset:mobile?0:blend(blend(0.19,-.19,passage),.19,finale),
    cameraX:blend(blend(3.6,-3.4,passage),1.5,finale),
    cameraY:blend(blend(3.25,2.0,passage),2.7,finale),
    cameraZ:blend(blend(10.5,9.5,passage),8.7,finale)+(mobile?.9:0),
    boxY:blend(-.2,-4.65,ease((p-.38)/.62)),
    lid:-1.85*exposed,
    ringLift:exposed*.62+passage*.55+finale*.75,
    ringTurn:passage*Math.PI*.46+finale*Math.PI*.88,
    light:blend(blend(0,.7,passage),1,finale)
  };
}
