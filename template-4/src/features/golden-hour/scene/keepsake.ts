import {clamp,lerp,smoothstep} from './journey.ts';

export type KeepsakePose={x:number;y:number;scale:number;angle:number;tilt:number;opacity:number};
/** A single tangible photo medallion travels independently of the camera.
 * On narrow screens it stays within the stage, then arrives at an unobstructed
 * ring-focused beat. The landscape remains visible behind it throughout. */
export function keepsakePose(progress:number,mobile:boolean,pointer={x:0,y:0}):KeepsakePose {
 const p=clamp(progress);
 const arrive=smoothstep(p/.48),leave=smoothstep((p-.70)/.18);
 const x=mobile?lerp(27,50,arrive):lerp(81,24,arrive);
 const y=mobile?lerp(36,54,arrive):lerp(73,54,arrive);
 return {
  x:x+clamp(pointer.x,-1,1)*.8+(mobile?0:leave*5),
  y:y+clamp(pointer.y,-1,1)*.65+leave*3,
  scale:lerp(.75,1.11,arrive)*(1-leave*.15),
  angle:lerp(-6,0,arrive)+leave*6,
  tilt:clamp(pointer.x,-1,1)*5.5,
  opacity:1-leave
 };
}


/** The sun-glass matte picks up the same time-of-day tint as the world, while
 * the genuine photograph stays readable rather than disappearing into shadow. */
export function keepsakeLighting(light:number) {
 const p=clamp(light);
 return {
  rim:`rgb(${Math.round(lerp(208,250,p))},${Math.round(lerp(167,219,p))},${Math.round(lerp(105,166,p))})`,
  brightness:lerp(1.02,.88,p),
  glow:lerp(.05,.26,p)
 };
}
