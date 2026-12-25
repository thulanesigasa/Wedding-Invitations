'use client';

import {useState} from 'react';
import {wedding} from '@/features/classic-affair/content';

export default function SealedInvitation(){
 const [opened,setOpened]=useState(false);
 return <div className="stationery">
   <button type="button" className="envelope" aria-expanded={opened} aria-controls="letter-detail" aria-label={opened?'Close the invitation envelope':'Open the wax-sealed invitation envelope'} data-open={opened} onClick={()=>setOpened(value=>!value)}>
    <span className="envelope-back" aria-hidden="true"/>
    <span className="envelope-flap" aria-hidden="true"/>
    <span className="letter" aria-hidden="true">
      <span className="letter-mark">E <span>&</span> J</span>
      <span className="letter-invites">The honour of your presence</span>
      <span className="letter-date">23 October 2027</span>
      <span className="letter-location">Franschhoek, South Africa</span>
    </span>
    <span className="envelope-pocket" aria-hidden="true"/>
    <span className="envelope-fold" aria-hidden="true"/>
    <span className="seal" aria-hidden="true"><span>E<span>&amp;</span>J</span></span>
   </button>
   <p className="envelope-instruction">{opened?'Touch the envelope to close it':'Touch the seal to open your invitation'}</p>
   <div id="letter-detail" className="sr-only" hidden={!opened} role="status">The honour of your presence is requested. {wedding.date}, {wedding.location}. All details are below.</div>
 </div>;
}
