'use client';
import {useState} from 'react';
export const Trail=()=>{
 const [position,setPosition]=useState(0);
 const step=Math.min(4,Math.floor(position/25));
 const captions=['Every journey begins somewhere.','We met far from home.','We learned to slow down together.','The desert became our quiet place.','And here we choose forever.'];
 return <div className="trail" data-step={step}>
  <div className="trail-scene">
   <img src="/templates/desert-promise/trail.webp" width="1200" height="400" alt="Illustrated trail across dunes toward a solitary acacia"/>
   <div className="trail-marker" aria-hidden="true"><span/></div>
  </div>
  <div className="trail-control">
   <label htmlFor="trail-range">Follow our trail</label>
   <input id="trail-range" type="range" min="0" max="100" step="1" value={position} onChange={e=>setPosition(Number(e.currentTarget.value))} aria-valuetext={captions[step]}/>
   <p role="status" aria-live="polite">{captions[step]}</p>
  </div>
 </div>
}
