import SealedInvitation from '@/components/SealedInvitation';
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
    <section className="hero" aria-labelledby="hero-title">
      <p className="invite-line">Together with our families, we invite you to the wedding of</p>
      <h1 id="hero-title">Elena <span>&amp;</span> James</h1>
      <p className="hero-date">23 October 2027 &nbsp; / &nbsp; Franschhoek</p>
      <SealedInvitation/>
      <a className="hero-link" href="#celebration">Discover the celebration <span aria-hidden="true">↓</span></a>
    </section>
    <section id="celebration" className="celebration" aria-labelledby="celebration-title">
      <div className="celebration-intro">
        <img src="/templates/classic-affair/merewood-house.webp" width="920" height="560" alt="Original ink illustration of an elegant stone country house surrounded by oak trees"/>
        <h2 id="celebration-title">A day to remember</h2>
        <p className="lede">Saturday, 23 October 2027<br/>{wedding.location}</p>
        <p className="body-copy">We would be honoured to have you beside us as we make our promises, raise a glass and share a beautiful evening with the people who matter most.</p>
        <CalendarExport/>
      </div>
      <div className="order" aria-labelledby="schedule-title">
        <div className="order-intro"><h2 id="schedule-title">The order of the day</h2><p>Join us from 15:00. All times are local.</p></div>
        <ol className="timeline">
          {timeline.map(item=><li key={item.time}><time>{item.time}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}
        </ol>
      </div>
    </section>
    <section className="story" aria-labelledby="story-title">
      <div className="story-inner"><div className="story-mark" aria-hidden="true"><span>E</span><span>&amp;</span><span>J</span></div>
      <div><h2 id="story-title">A life together</h2><p>Our first conversation lasted until the restaurant closed. Since then, we have found the extraordinary in the everyday: Sunday mornings, long walks and dinners with friends.</p><p>With our families and favourite people beside us, we are ready for the next chapter. Thank you for being part of our story.</p><p className="signature">Elena &amp; James</p></div></div>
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
