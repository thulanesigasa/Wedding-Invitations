import {answers,timeline,wedding} from './content';
import {DesertJourney} from '@/components/DesertJourney';
import DesertRsvp from '@/components/DesertRsvp';
import CalendarExport from '@/components/CalendarExport';

const art='/templates/desert-promise/';
export default function DesertPromise(){
 return <>
  <a className="skip-link" href="#main">Skip to invitation</a>
  <header className="mast"><a className="wordmark" href="#home">A <span>&</span> E</a><nav aria-label="Invitation"><a href="#our-story">Our story</a><a href="#celebration">The day</a><a href="#rsvp">RSVP</a></nav></header>
  <main id="main">
   <DesertJourney>
    <section className="chapter chapter-hero" id="home" aria-labelledby="invitation-title">
     <figure className="chapter-still"><img className="still-world" src={art+'journey-dunes.webp'} width="1280" height="720" alt="Original 3D illustration of the Namib desert and distant acacia wedding setting"/></figure>
     <div className="chapter-copy hero-copy">
      <div><p className="intro">Together with our families,</p><h1 id="invitation-title">Amara <span>&</span> Elias</h1></div>
      <p className="invitation-line">Under the open sky,<br/>we choose each other.</p>
      <div className="hero-date"><p>11 September 2027</p><p>Namib Desert, Namibia</p><a className="text-link" href="#our-story">Follow our journey <span aria-hidden="true">↓</span></a></div>
     </div>
    </section>
    <section className="chapter chapter-story" id="our-story">
     <figure className="chapter-still chapter-still-story"><img className="still-world" src={art+'journey-trail.webp'} width="1280" height="720" loading="lazy" decoding="async" alt="Original 3D illustration of the desert trail approaching the lantern-lined ceremony"/><img className="still-ring" src={art+'photo-rings.webp'} width="1120" height="700" loading="lazy" decoding="async" alt="Real photograph of two gold wedding bands resting on textured sandstone"/></figure>
     <div className="chapter-copy"><span className="live-ring-description sr-only">Real photographic detail: two gold wedding bands resting on sandstone.</span><h2>Our way to here</h2><div><p className="story-lead">From two paths to one.</p><p>We found each other on a journey that neither of us had planned. Years later, beneath the desert sky, we knew we wanted to return with the people we love most. Join us for a day of stillness, laughter, and a promise that lasts a lifetime.</p></div></div>
    </section>
    <section className="chapter chapter-day" id="celebration">
     <figure className="chapter-still"><img className="still-world" src={art+'journey-ceremony.webp'} width="1280" height="720" loading="lazy" decoding="async" alt="Original 3D illustration of the floral arch, timber canopy, acacias, lanterns and ceremony aisle"/></figure>
     <div className="chapter-copy"><h2>A day beneath<br/>the acacias</h2><div><p>{wedding.date}<br/>{wedding.location}</p><a className="text-link" href="#day-details">Discover the day <span aria-hidden="true">↓</span></a></div><CalendarExport/></div>
    </section>
   </DesertJourney>
   <section className="day section" id="day-details"><div className="day-intro"><h2>From daylight<br/>to starlight</h2><p>A ceremony beneath the acacias, a shared supper and dancing under the open sky.</p><figure className="ceremony-photo"><img src={art+'photo-ceremony.webp'} width="1600" height="1000" loading="lazy" decoding="async" alt="Illustrative real wedding photograph of an empty floral timber arch and wooden chairs against a dry hillside"/></figure></div><ol className="timeline">{timeline.map(item=><li key={item.time}><time>{item.time}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}</ol></section>
   <section className="guest section"><figure className="guest-photographs"><img src={art+'dunes.webp'} width="1600" height="900" loading="lazy" decoding="async" alt="Real photograph of terracotta dunes and scattered acacias in Sossusvlei, Namibia"/><img src={art+'photo-camp.webp'} width="1320" height="880" loading="lazy" decoding="async" alt="Illustrative real photograph of a desert camp with canvas tents, woven cushions and lanterns"/></figure><div><h2>Make yourself<br/>at home</h2><h3>Where to find us</h3><p>The Acacia House, near Sesriem in Namibia. Please arrange your stay and travel before the wedding weekend. We will share individual directions with guests.</p><p className="photo-note">Photography reflects the atmosphere of the celebration; specific venue details will be shared with invited guests.</p><h3>What to bring</h3><p>Light, comfortable clothing for the warmth of the afternoon, shoes for sandy paths, and a layer for the cool desert night.</p><div className="faq">{answers.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
   <section className="reply section" id="rsvp"><div><h2>Come share<br/>our horizon</h2><p>Kindly reply by {wedding.deadline}.</p><p>We would love to celebrate with you.</p></div><DesertRsvp/></section>
  </main>
  <footer><span>Amara & Elias</span><span>{wedding.date}</span><a href="#home">Back to the top ↑</a></footer>
 </>
}
