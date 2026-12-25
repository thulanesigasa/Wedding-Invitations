const clamp=(v:number)=>Math.max(0,Math.min(1,v));
/** The photographic ring detail is a single foreground moment in the original world. */
export function ringPose(rawProgress:number){
 const p=clamp(Number.isFinite(rawProgress)?rawProgress:0);
 const entry=clamp((p-.26)/.17),exit=clamp((p-.58)/.14);
 const enter=1-(1-entry)**3,leave=exit*exit;
 const opacity=enter*(1-leave);
 return {
  visible:opacity>.001,
  opacity,
  x:(1-enter)*24+leave*20,
  y:(1-enter)*12+leave*15,
  scale:.83+enter*.17-leave*.10,
  yaw:-16+enter*12+leave*12,
  roll:-3+enter*1.5+leave*3,
 };
}
