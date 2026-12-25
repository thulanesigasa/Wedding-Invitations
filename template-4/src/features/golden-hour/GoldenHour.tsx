import SunsetDial from '@/components/SunsetDial';
import CalendarExport from '@/components/CalendarExport';
import GoldenRsvp from '@/components/GoldenRsvp';
import {photographs,photoLicense,photoPath} from './scene/photographs';
import {answers,timeline,wedding} from './content';

export default function GoldenHour(){
 return <>
  <a className="skip-link" href="#main">Skip to invitation</a>
  <header className="topbar">
   <a className="wordmark" href="#main">Mila & Daniel</a>
   <nav aria-label="Main navigation"><a href="#story">Our story</a><a href="#day">The day</a><a href="#travel">Travel</a><a href="#rsvp">RSVP</a></nav>
  </header>
  <main id="main">
   <SunsetDial/>
   <section className="day chapter" id="day" aria-labelledby="day-title">
    <div className="day-intro"><h2 id="day-title">An afternoon<br/>into evening</h2><p>One long, slow celebration of love at {wedding.location}.</p><CalendarExport/><figure className="ceremony-detail"><img src={photoPath(photographs[1].file)} alt={photographs[1].alt} width={photographs[1].width} height={photographs[1].height} loading="lazy"/></figure></div>
    <ol className="timeline">{timeline.map(item=><li key={item.time}><time>{item.time}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}</ol>
   </section>
   <section className="travel chapter" id="travel" aria-labelledby="travel-title">
    <div className="travel-photo" aria-hidden="true"></div><div className="travel-copy"><h2 id="travel-title">The valley awaits</h2><h3>{wedding.location}</h3><p>{wedding.address}</p><p>Allow roughly an hour from Cape Town, or 20 minutes from Stellenbosch. Plan to arrive at 15:30 to enjoy a welcome drink before the ceremony.</p><p>Guest parking is available, and the celebration moves indoors for dinner after sunset.</p></div>
   </section>
   <section className="faq chapter" aria-labelledby="faq-title"><h2 id="faq-title">A few details</h2><div>{answers.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>
   <section className="rsvp chapter" id="rsvp" aria-labelledby="rsvp-title"><div className="rsvp-copy"><h2 id="rsvp-title">Save us<br/>a dance</h2><p>We'd love to celebrate with you. Please let us know by {wedding.deadline}.</p><p>Prepare your RSVP here, then copy and share it directly with us.</p><figure className="reception-detail"><img src={photoPath(photographs[3].file)} alt={photographs[3].alt} width={photographs[3].width} height={photographs[3].height} loading="lazy"/></figure></div><GoldenRsvp/></section>
  </main>
  <footer><div><p>With love, Mila &amp; Daniel</p><p>18 September 2027 · Stellenbosch</p></div><details className="photo-credits"><summary>Photographic credits</summary><p>These illustrative photographs depict other real locations and wedding details, not the fictional couple or estate.</p><ul>{photographs.map(shot=><li key={shot.id}><a href={shot.source} rel="noreferrer">{shot.author} · {shot.id}</a></li>)}</ul><p>Used under the <a href={photoLicense} rel="noreferrer">Unsplash License</a>; cropped, optimized and visually graded.</p></details><a href="#main">Back to top</a></footer>
 </>;
}
