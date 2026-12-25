'use client';
import {useState} from 'react';
import {moments} from '@/features/golden-hour/content';

export default function SunsetDial(){
 const [evening,setEvening]=useState(false);
 const moment=evening?moments.evening:moments.daylight;
 return (
  <figure className="sunset" data-evening={evening}>
   <div className="landscape">
    <div className="scene scene-day" aria-hidden="true" />
    <div className="scene scene-night" aria-hidden="true" />
    <div key={moment.time} className="moment-caption">
     <time>{moment.time}</time>
     <h2>{moment.title}</h2>
     <p>{moment.detail}</p>
    </div>
    <button type="button" className="sun-dial" aria-pressed={evening} aria-label="Follow the sun, switch between ceremony and reception" aria-describedby="scene-state" onClick={()=>setEvening(value=>!value)}>
     <span className="dial-arc" aria-hidden="true"><span className="dial-arm"><span className="dial-orb"/></span><span className="dial-horizon"/></span>
     <span className="dial-label">Follow the sun</span>
    </button>
   </div>
   <figcaption className="scene-caption"><span>From the first golden rays to the last dance</span><span id="scene-state" role="status" aria-live="polite">{evening?'Evening reception selected':'Afternoon ceremony selected'}</span></figcaption>
  </figure>
 );
}
