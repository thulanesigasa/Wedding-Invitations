import CalendarExport from '@/components/CalendarExport';
import CoastalRsvp from '@/components/CoastalRsvp';
import { Arrow } from '@/components/Arrow';
import { celebration,schedule,questions } from './content';
import './style.css';

export default function CoastalVows(){return <div className="coastal">
 <a className="skip" href="#main">Skip to invitation</a>
 <header className="topbar wrap"><a href="#main" className="wordmark" aria-label="Back to invitation">Nia<span>&amp;</span>Luca</a><nav aria-label="Invitation navigation"><a href="#story">Our story</a><a href="#day">The day</a><a href="#travel">Travel</a><a className="nav-rsvp" href="#rsvp">RSVP <Arrow/></a></nav></header>
 <main id="main">
  <section className="hero" aria-labelledby="couple">
   <div className="hero-copy wrap">
    <h1 id="couple">Nia &amp; Luca</h1>
    <p className="hero-date"><time dateTime="2027-12-11">11 December 2027</time><span aria-hidden="true">·</span> Hermanus</p>
    <p className="hero-message">Together with our families, we would love you to celebrate with us by the sea.</p>
    <a className="button" href="#rsvp">Respond to our invitation <Arrow/></a>
   </div>
   <img className="horizon" src="/templates/coastal-vows/horizon.svg" alt="Original seaside illustration with a sailboat, ocean and sandy shore" width="1600" height="560" fetchPriority="high"/>
  </section>
  <section className="story wrap" id="story" aria-labelledby="story-title">
   <h2 id="story-title">Always drawn to the sea</h2><p className="story-lead">We met on a road trip along the coast, where an unplanned stop became the beginning of our story.</p>
   <div className="story-body"><p>Years later, our favourite days still start with coffee, a long walk beside the water and plans that grow into adventures. The ocean has always been our place to slow down and find each other again.</p><p>This December we will be beside the sea with the people we love. We are so excited to share our favourite place, a beautiful meal and a lifetime's worth of happy memories with you.</p></div>
  </section>
  <section className="day" id="day" aria-labelledby="day-title"><div className="wrap day-inner">
   <div className="day-heading"><div><h2 id="day-title">The wedding day</h2><p>Saturday, 11 December 2027<br/><strong>The Tide House, Hermanus</strong></p></div><CalendarExport event={celebration} filename="nia-and-luca.ics"/></div>
   <ol className="timeline" aria-label="Order of events">{schedule.map(item=><li key={item.time}><time dateTime={item.time}>{item.time}</time><h3>{item.title}</h3><p>{item.description}</p></li>)}</ol>
  </div></section>
  <section className="travel wrap" id="travel" aria-labelledby="travel-title">
   <div className="travel-intro"><h2 id="travel-title">Make a weekend of it</h2><p className="travel-lead">Stay a little longer and enjoy the coastal air.</p><svg className="compass" width="110" height="110" viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="42" fill="none" stroke="currentColor" strokeWidth="1"/><circle cx="55" cy="55" r="33" fill="none" stroke="currentColor" strokeWidth="1"/><path d="M55 13 63 48 97 55 63 62 55 97 47 62 13 55 47 48Z" fill="none" stroke="currentColor" strokeWidth="1"/><path d="m55 20 8 28-8 7-8-7Z" fill="currentColor"/><circle cx="55" cy="55" r="3" fill="currentColor"/></svg></div>
   <div className="travel-details"><article><h3>Getting there</h3><p>Hermanus is a lovely coastal drive from Cape Town. Plan extra travel time on the day and arrive by 15:30 for the welcome. Parking is available at the venue.</p></article>
    <article><h3>Where to stay</h3><p>Consider staying near the Hermanus waterfront or town centre. Book ahead for the December holiday season and arrange a ride back after the celebration.</p></article>
    <article><h3>What to bring</h3><p>Coastal semi-formal clothing, comfortable shoes and a layer for the evening sea breeze. Your company is truly the only gift we need.</p></article></div>
  </section>
  <section className="faq wrap" aria-labelledby="faq-title"><h2 id="faq-title">Before you set sail</h2><div className="question-list">{questions.map(([question,answer])=><details key={question}><summary>{question}<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none"><path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" d="M4 10h12M10 4v12"/></svg></summary><p>{answer}</p></details>)}</div></section>
  <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title"><div className="wrap rsvp-inner"><div className="rsvp-copy"><h2 id="rsvp-title">Will we see you by the sea?</h2><p className="rsvp-date">Please respond by <time dateTime="2027-11-13">13 November 2027</time>.</p><p>Prepare your RSVP below and share it directly with your hosts.</p><p className="signoff">Love, Nia &amp; Luca</p></div><CoastalRsvp/></div></section>
 </main>
 <footer className="wrap footer"><span>Nia &amp; Luca<span className="footer-date"> · 11 December 2027</span></span><a href="#main">Back to top <Arrow/></a></footer>
 </div>}
