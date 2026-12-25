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
