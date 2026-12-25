import RingJourney from './RingJourney';
import CalendarExport from '@/components/CalendarExport';
import ClassicRsvp from '@/components/ClassicRsvp';
import {answers,timeline,wedding} from './content';

export default function ClassicAffair(){
 return <>
  <a href="#main" className="skip-link">Skip to invitation</a>
  <header className="nav">
   <a href="#main" className="monogram" aria-label="Elena and James, invitation">E<span>&amp;</span>J</a>
   <nav aria-label="Main navigation"><a href="#celebration">The celebration</a><a href="#travel">Guest details</a><a href="#rsvp">RSVP</a></nav>
  </header>
  <main id="main">
    <RingJourney calendar={<CalendarExport/>}/>
    <section className="celebration" aria-labelledby="schedule-title">
      <div className="order">
        <div className="order-intro">
          <figure className="reception-photo"><img src="/templates/classic-affair/reception-inspiration.webp" width="1560" height="1038" alt="Photograph of a candlelit wedding table with flower arrangements" loading="lazy"/><figcaption>Reception inspiration</figcaption></figure>
          <h2 id="schedule-title" tabIndex={-1}>The order of the day</h2>
          <p>Join us from 15:00. All times are local.</p>
        </div>
        <ol className="timeline">
          {timeline.map(item=><li key={item.time}><time>{item.time}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}
        </ol>
      </div>
    </section>
    <section className="guest-section" id="travel" aria-labelledby="travel-title">
      <h2 id="travel-title">Your visit</h2>
      <div className="visit-columns">
        <article><h3>Getting here</h3><p>{wedding.location}<br/>{wedding.address}</p><p>Allow about 75 minutes from Cape Town. Guest parking is located beside the courtyard. If you are staying in Franschhoek, arrange a local taxi or a designated driver in advance.</p></article>
        <article><h3>Staying nearby</h3><p>The village of Franschhoek is a convenient base for the weekend, with boutique hotels and guesthouses close to the main road.</p><p>Our celebration concludes at 23:00. Please book transport before the day.</p></article>
      </div>
      <div className="faq"><h3>A few details</h3><div>{answers.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div>
    </section>
    <section className="rsvp-section" id="rsvp" aria-labelledby="rsvp-title">
      <div className="rsvp-heading"><h2 id="rsvp-title">Kindly reply</h2><p>Please let us know by {wedding.deadline}.</p><p>Prepare your response, then copy it to share directly with us.</p></div>
      <ClassicRsvp/>
    </section>
  </main>
  <footer><a href="#main" className="monogram" aria-label="Back to top">E<span>&amp;</span>J</a><p>23 October 2027 · Franschhoek</p><a href="#main">Back to top</a></footer>
 </>;
}
