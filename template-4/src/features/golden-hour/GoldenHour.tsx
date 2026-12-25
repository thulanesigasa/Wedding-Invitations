import SunsetDial from '@/components/SunsetDial';
import CalendarExport from '@/components/CalendarExport';
import GoldenRsvp from '@/components/GoldenRsvp';
import {answers,timeline,wedding} from './content';

export default function GoldenHour(){
 return <>
  <a className="skip-link" href="#main">Skip to invitation</a>
  <header className="topbar">
   <a className="wordmark" href="#main">Mila & Daniel</a>
   <nav aria-label="Main navigation"><a href="#story">Our story</a><a href="#day">The day</a><a href="#travel">Travel</a><a href="#rsvp">RSVP</a></nav>
  </header>
  <main id="main">
   <section className="opening" aria-labelledby="hero-title">
    <div className="opening-title"><p className="invite-line">Together with our families, we invite you to celebrate</p><h1 id="hero-title">Mila <span>&amp;</span> Daniel</h1></div>
    <div className="opening-aside"><p>{wedding.date}<br/>{wedding.location}</p><a className="primary-button" href="#rsvp">Join us at golden hour</a></div>
   </section>
   <SunsetDial/>
   <section className="story chapter" id="story" aria-labelledby="story-title">
    <div className="story-portrait"><img src="/templates/golden-hour/olive-light.webp" width="960" height="1160" alt="Original illustration of two people beneath an olive tree at sunset" loading="lazy"/></div>
    <div className="story-copy"><h2 id="story-title">All the days<br/>led to this</h2><p>We met over coffee on a rainy afternoon, and somehow every ordinary day after that felt a little more like home.</p><p>From long drives into the mountains to dinners that lasted well past midnight, our favourite memories have always been made around the people we love.</p><p>Now we get to gather everyone in one place, and we can’t imagine this day without you.</p><p className="signature">With love, Mila &amp; Daniel</p></div>
   </section>
   <section className="day chapter" id="day" aria-labelledby="day-title">
    <div className="day-intro"><h2 id="day-title">An afternoon<br/>into evening</h2><p>One long, slow celebration of love at {wedding.location}.</p><CalendarExport/></div>
    <ol className="timeline">{timeline.map(item=><li key={item.time}><time>{item.time}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}</ol>
   </section>
   <section className="travel chapter" id="travel" aria-labelledby="travel-title">
    <div className="travel-photo" aria-hidden="true"></div><div className="travel-copy"><h2 id="travel-title">The valley awaits</h2><h3>{wedding.location}</h3><p>{wedding.address}</p><p>Allow roughly an hour from Cape Town, or 20 minutes from Stellenbosch. Plan to arrive at 15:30 to enjoy a welcome drink before the ceremony.</p><p>Guest parking is available, and the celebration moves indoors for dinner after sunset.</p></div>
   </section>
   <section className="faq chapter" aria-labelledby="faq-title"><h2 id="faq-title">A few details</h2><div>{answers.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>
   <section className="rsvp chapter" id="rsvp" aria-labelledby="rsvp-title"><div className="rsvp-copy"><h2 id="rsvp-title">Save us<br/>a dance</h2><p>We'd love to celebrate with you. Please let us know by {wedding.deadline}.</p><p>Prepare your RSVP here, then copy and share it directly with us.</p></div><GoldenRsvp/></section>
  </main>
  <footer><p>With love, Mila &amp; Daniel</p><p>18 September 2027 · Stellenbosch</p><a href="#main">Back to top</a></footer>
 </>;
}
