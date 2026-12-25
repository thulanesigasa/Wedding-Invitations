import CalendarExport from '@/components/CalendarExport';
import CoastalRsvp from '@/components/CoastalRsvp';
import { Arrow } from '@/components/Arrow';
import { celebration,schedule,questions } from './content';
import CoastalJourney from './CoastalJourney';
import './style.css';

export default function CoastalVows(){return <div className="coastal">
 <a className="skip" href="#main">Skip to invitation</a>
 <header className="topbar wrap"><a href="#main" className="wordmark" aria-label="Back to invitation">Nia<span>&amp;</span>Luca</a><nav aria-label="Invitation navigation"><a href="#story">Our story</a><a href="#day">The day</a><a href="#travel">Travel</a><a className="nav-rsvp" href="#rsvp">RSVP <Arrow/></a></nav></header>
 <main id="main">
  <CoastalJourney/>
  <section className="day" id="day" aria-labelledby="day-title"><div className="wrap day-inner">
   <div className="day-content"><div className="day-heading"><div><h2 id="day-title">The wedding day</h2><p>Saturday, 11 December 2027<br/><strong>The Tide House, Hermanus</strong></p></div><CalendarExport event={celebration} filename="nia-and-luca.ics"/></div>
   <ol className="timeline" aria-label="Order of events">{schedule.map(item=><li key={item.time}><time dateTime={item.time}>{item.time}</time><h3>{item.title}</h3><p>{item.description}</p></li>)}</ol></div>
   <figure className="ceremony-photo"><img src="/templates/coastal-vows/terrace.webp" alt="White flowers and green foliage over a coastal wedding arch with the sea beyond" width="1133" height="1700" loading="lazy" decoding="async"/><figcaption>Ceremony inspiration · Luiz Lorencetti</figcaption></figure>
  </div></section>
  <section className="travel wrap" id="travel" aria-labelledby="travel-title">
   <div className="travel-intro"><h2 id="travel-title">Make a weekend of it</h2><p className="travel-lead">Stay a little longer and enjoy the coastal air.</p><figure className="travel-photo"><img src="/templates/coastal-vows/horizon.webp" alt="Rocky Hermanus shoreline and vivid blue sea" width="1500" height="1125" loading="lazy" decoding="async"/><figcaption>Hermanus coastline · Ros NL</figcaption></figure></div>
   <div className="travel-details"><article><h3>Getting there</h3><p>Hermanus is a lovely coastal drive from Cape Town. Plan extra travel time on the day and arrive by 15:30 for the welcome. Parking is available at the venue.</p></article>
    <article><h3>Where to stay</h3><p>Consider staying near the Hermanus waterfront or town centre. Book ahead for the December holiday season and arrange a ride back after the celebration.</p></article>
    <article><h3>What to bring</h3><p>Coastal semi-formal clothing, comfortable shoes and a layer for the evening sea breeze. Your company is truly the only gift we need.</p></article></div>
  </section>
  <section className="faq wrap" aria-labelledby="faq-title"><h2 id="faq-title">Before you set sail</h2><div className="question-list">{questions.map(([question,answer])=><details key={question}><summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
  <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title"><div className="wrap rsvp-inner"><div className="rsvp-copy"><h2 id="rsvp-title">Will we see you by the sea?</h2><p className="rsvp-date">Please respond by <time dateTime="2027-11-13">13 November 2027</time>.</p><p>Prepare your RSVP below and share it directly with your hosts.</p><p className="signoff">Love, Nia &amp; Luca</p></div><CoastalRsvp/></div></section>
 </main>
 <footer className="wrap footer"><span>Nia &amp; Luca<span className="footer-date"> · 11 December 2027</span></span><a href="#main">Back to top <Arrow/></a></footer>
 </div>}
