export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const smooth = (value: number) => { const x = clamp(value); return x * x * (3 - 2 * x); };
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function gardenProgress(scroll: number, opened: boolean) {
  const progress = clamp(scroll);
  return {
    unfold: smooth(Math.max((progress - .06) / .34, opened ? 1 : 0)),
    journey: smooth((progress - .42) / .58),
  };
}
export function scrollFraction(top: number, height: number, stageHeight: number) {
  return clamp(-top / Math.max(1, height - stageHeight));
}

/** The oval photographic memento has its own depth and follows the physical
 * letter choreography, then exits beside the envelope as the garden opens. */
export function keepsakePose(fold:number,travel:number,desktop:boolean) {
 const f=clamp(fold),t=clamp(travel);
 return { x:mix(desktop?1.76:1.38,desktop?8:5.5,t),y:mix(.38,.68,f)+t*.7,z:mix(1.32,1.60,f),size:mix(desktop?.84:.66,desktop?.92:.72,f)*(1-.3*t) };
}
