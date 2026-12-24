import CityArtwork from '@/components/CityArtwork';
import CityTicket from '@/components/CityTicket';
import CalendarExport from '@/components/CalendarExport';
import CityRsvp from '@/components/CityRsvp';
import {wedding,timeline,faqs} from './content';

export default function CityCeremony(){
 return <>
  <a className="skip-link" href="#main">Skip to invitation</a>
  <header className="site-header shell">
   <a href="#main" className="monogram" aria-label="Leila and Sizwe — home">L<span>+</span>S</a>
   <nav aria-label="Invitation"><a href="#our-story">Our story</a><a href="#the-day">The day</a><a href="#details">Details</a><a href="#rsvp" className="nav-rsvp">RSVP <span aria-hidden="true">→</span></a></nav>
  </header>
  <main id="main">
   <section className="hero shell" aria-labelledby="wedding-title">
    <div className="hero-copy">
     <p className="hero-intro">Together with our families, we invite you to celebrate</p>
     <h1 id="wedding-title">Leila<br/><span>&amp; Sizwe</span></h1>
     <p className="hero-date"><time dateTime="2027-10-16">{wedding.day}</time><br/><span>{wedding.venue} · {wedding.district}</span></p>
     <div className="hero-actions"><a href="#rsvp" className="primary-button">Join the celebration <span aria-hidden="true">→</span></a><CalendarExport/></div>
    </div>
    <div className="hero-visual">
     <CityArtwork/>
     <CityTicket/>
    </div>
   </section>
   <section className="story shell section" id="our-story" aria-labelledby="story-title">
    <h2 id="story-title">A city built<br/>our story</h2>
    <div className="story-text"><p>What began with coffee on a rainy Saturday turned into eight years of getting wonderfully lost together. Johannesburg became our meeting place, our home and the backdrop to the life we’ve made.</p><p>Now we want our favourite people in the same room, in the city that brought us together. Come hungry, wear your dancing shoes and make another memory with us.</p><p className="signed">With love, Leila &amp; Sizwe</p></div>
   </section>
   <section className="day-section" id="the-day" aria-labelledby="day-title">
    <div className="shell day-inner">
     <div><h2 id="day-title">The day<br/>in the city</h2><p>From the first toast to the last dance, here’s how we’ll celebrate.</p><CalendarExport/></div>
     <ol className="timeline">{timeline.map(item=><li key={item.time}><time>{item.time}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}</ol>
    </div>
   </section>
   <section className="details shell section" id="details" aria-labelledby="details-title">
    <div><h2 id="details-title">Make your<br/>way here</h2><p className="venue-name">{wedding.venue}</p><p>{wedding.district}</p><p className="details-note">Both the ceremony and reception take place at the hall. Arrive from 16:00; the ceremony begins at 16:30.</p></div>
    <div className="faq"><h3>Good to know</h3>{faqs.map(item=><details key={item.q}><summary>{item.q}</summary><div className="faq-answer"><p>{item.a}</p></div></details>)}</div>
   </section>
   <section className="reply-section" id="rsvp" aria-labelledby="rsvp-title">
    <div className="shell reply-inner">
     <div><h2 id="rsvp-title">Count<br/>me in</h2><p>Let us know by <strong>{wedding.rsvpDeadline}</strong>. Prepare your reply here, then share it directly with us.</p><div className="reply-mark" aria-hidden="true">L<span>+</span>S</div></div>
     <CityRsvp/>
    </div>
   </section>
  </main>
  <footer className="shell site-footer"><span>Leila &amp; Sizwe</span><span>16 October 2027 · Johannesburg</span><a href="#main">Back to top ↑</a></footer>
 </>;
}
