/** Scroll and keyboard share the same continuous normalized route. */
export function journeyProgress(scrollTop:number,travel:number){
 return Math.max(0,Math.min(1,Number.isFinite(scrollTop)&&travel>0?scrollTop/travel:0));
}
export function settleProgress(current:number,target:number,delta:number){
 const next=current+(target-current)*(1-Math.exp(-delta*11));
 return Math.abs(next-target)<.0003?target:next;
}
