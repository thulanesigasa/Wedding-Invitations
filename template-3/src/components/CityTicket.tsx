'use client';
import {useState} from 'react';
export default function CityTicket(){
 const [open,setOpen]=useState(false);
 return <div className={'city-ticket'+(open?' is-open':'')}>
  <button type="button" className="ticket-control" aria-expanded={open} aria-controls="ticket-details" onClick={()=>setOpen(v=>!v)}>
   <span className="ticket-body"><span className="ticket-title">Your invitation</span><span>Saturday, 16 October</span><span className="ticket-action">{open?'Fold the ticket':'Open the ticket'} <span aria-hidden="true">{open?'−':'+'}</span></span></span>
   <span className="ticket-stub" aria-hidden="true"><span>16</span><span>OCT</span><span className="barcode"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></span></span>
  </button>
  <div className="ticket-reveal" id="ticket-details" inert={!open} aria-hidden={!open}>
   <div className="ticket-clip"><div className="ticket-details">
    <span className="ticket-detail-time">16:00</span><div><strong>Foundry Hall</strong><span>Arrive for a welcome drink</span></div>
    <a href="#the-day">View the schedule <span aria-hidden="true">↓</span></a>
   </div></div>
  </div>
 </div>;
}
