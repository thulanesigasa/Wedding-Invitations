'use client';
import {makeCalendar} from '@/lib/calendar';
import {event} from '@/features/golden-hour/content';
export default function CalendarExport(){
 function save(){
  const url=URL.createObjectURL(new Blob([makeCalendar(event)],{type:'text/calendar;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='mila-daniel-wedding.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
 }
 return <button className="subtle-button" type="button" onClick={save}>Save to calendar</button>;
}
