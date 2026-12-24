'use client';
import { makeCalendar, type CelebrationDate } from '@/lib/calendar';
import { Arrow } from './Arrow';

export default function CalendarExport({event,filename}:{event:CelebrationDate;filename:string}) {
 function download(){
  const url=URL.createObjectURL(new Blob([makeCalendar(event)],{type:'text/calendar;charset=utf-8'}));
  const anchor=document.createElement('a');anchor.href=url;anchor.download=filename;anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
 }
 return <button type="button" className="text-link calendar-link" onClick={download}>Save the date <Arrow direction="down"/></button>;
}
