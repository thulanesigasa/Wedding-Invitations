import {clamp,smoothstep,lerp} from './journey.ts';

export const photographs=[
 {id:'vineyard',file:'photo-vineyard.webp',alt:'Warm sunset over the vineyard and mountains in Tulbagh, South Africa',width:1880,height:1254,author:'Ryan Cuerden',source:'https://unsplash.com/photos/the-sun-is-setting-over-a-vineyard-with-mountains-in-the-background-lgseDE55DTI'},
 {id:'ceremony',file:'photo-ceremony.webp',alt:'White fabric and green foliage draping an outdoor wedding arch beneath mountains',width:1200,height:1800,author:'jason hu',source:'https://unsplash.com/photos/wedding-arch-with-fabric-and-flowers-yNa_oiof4TQ'},
 {id:'rings',file:'photo-rings.webp',alt:'Two real gold wedding bands resting together on the folds of a white bridal veil',width:1300,height:920,author:'Adi Albulescu',source:'https://unsplash.com/photos/two-gold-wedding-rings-on-white-fabric-hNo86T4HMZM'},
 {id:'reception',file:'photo-reception.webp',alt:'An intimate long wedding table with candles and suspended foliage',width:1201,height:1800,author:'Annie Spratt',source:'https://unsplash.com/photos/empty-table-and-chairs-with-candles-NrZ_Jqv9Xnw'}
] as const;
export const photoLicense='https://unsplash.com/license';
export const photoPath=(file:string)=>'/templates/golden-hour/'+file;
const transitions=[{start:.17,end:.32},{start:.39,end:.54},{start:.69,end:.86}];
export type PhotoFrame={opacity:number;scale:number;x:number;y:number;brightness:number;saturation:number;warmth:number};

/** A scroll camera passes through four authentic photographs. Every cut has an
 * opaque underlying layer; the entering image advances into the foreground. */
export function photoFrames(progress:number,light:number,pointer={x:0,y:0}):PhotoFrame[]{
 const p=clamp(progress),phase=clamp(light);
 const blends=transitions.map(({start,end})=>smoothstep((p-start)/(end-start)));
 const weights=[1,blends[0],blends[1],blends[2]];
 const phaseGrade=Math.pow(phase,1.2);
 return photographs.map((_,i)=>{
  const active=weights[i]>0&&(i===3||weights[i+1]<1);
  const starts=[0,.17,.39,.69],ends=[.32,.54,.86,1];
  const shotProgress=clamp((p-starts[i])/(ends[i]-starts[i]));
  const directional=(i===1?-1:1);
  return {
   opacity:active?weights[i]:0,
   scale:lerp(1.035,i===2?1.09:1.12,shotProgress),
   x:directional*lerp(.65,-.65,shotProgress)+(i===2?-1.5:0)+clamp(pointer.x,-1,1)*.55,
   y:lerp(.55,-.55,shotProgress)+clamp(pointer.y,-1,1)*.35,
   // This is photographic grading, not a claim that we re-lit the real scene.
   brightness:lerp(i===3?1.08:1.05,i===3?.78:.57,phaseGrade),
   saturation:lerp(1.02,.72,phaseGrade),
   warmth:lerp(.12,0,phaseGrade)
  };
 });
}
