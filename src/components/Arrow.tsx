export function Arrow({direction='up-right'}:{direction?:'up-right'|'down'}) {
 return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d={direction==='down'?'M12 4v15m-6-6 6 6 6-6':'M7 17 17 7M7 7h10v10'} />
 </svg>;
}
