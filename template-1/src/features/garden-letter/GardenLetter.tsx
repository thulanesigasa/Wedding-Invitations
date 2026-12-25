import RsvpForm from '@/components/RsvpForm';
import CalendarExport from '@/components/CalendarExport';
import { Arrow } from '@/components/Arrow';
import { celebration, schedule, questions } from './content';
import GardenExperience from './GardenExperience';
import './style.css';

export default function GardenLetter() {
 return <div className="garden-letter">
  <a className="skip" href="#main">Skip to invitation</a>
  <header className="topbar"><a className="monogram" href="#main" aria-label="Back to invitation">A<span>&amp;</span>D</a><nav aria-label="Invitation navigation"><a href="#story">Our story</a><a href="#celebration">The celebration</a><a href="#details">Guest details</a><a className="nav-rsvp" href="#rsvp">RSVP <Arrow/></a></nav></header>
  <main id="main">
   <section className="garden-journey" aria-labelledby="couple"><div className="hero">
    <div className="hero-copy"><div className="hero-messages"><div className="opening-message"><h1 id="couple">Amara <span>&amp;</span><br/>Daniel</h1><p className="date"><time dateTime="2027-10-16">Saturday, 16 October 2027</time><span aria-hidden="true"> · </span>Cape Town</p><p className="welcome">Together with our families, we invite you to share a day filled with love, good food and the people who mean the most to us.</p></div><div className="arrival-message" aria-hidden="true"><p className="arrival-title">Meet us in the garden</p><p className="date">The Olive Garden Estate, Cape Town</p><p className="welcome">An afternoon ceremony, a shared table, and a night under the stars.</p></div></div><a className="button" href="#rsvp">Respond to our invitation <Arrow/></a></div>
    <GardenExperience/>
   </div></section>
   <section id="story" className="story section"><h2>Love, in the <br/>little things</h2><div className="story-prose"><p className="lead">From an unexpected first meeting to a thousand ordinary moments, the best part of our story has always been sharing it.</p><p>We met on a summer afternoon, when a conversation about books turned into an evening we didn't want to end. Since then we have built a life around slow Sundays, long walks and making room for the people we love.</p><p>This October, we are bringing our favourite people together to celebrate the next chapter. Come as you are, stay a little longer, and make the day yours too.</p></div></section>
   <section id="celebration" className="celebration"><div className="section celebration-inner">
    <div className="celebration-intro"><h2>The celebration</h2><p className="lead">A garden ceremony, a shared table and a night under the stars.</p><p className="place"><svg aria-hidden="true" width="20" height="24" viewBox="0 0 20 24" fill="none"><path d="M10 21s8-6.7 8-12a8 8 0 1 0-16 0c0 5.3 8 12 8 12Z" stroke="currentColor" strokeWidth="1.8"/><circle cx="10" cy="9" r="2.6" stroke="currentColor" strokeWidth="1.8"/></svg><span>Saturday, 16 October 2027<br/>The Olive Garden Estate, Cape Town</span></p><CalendarExport event={celebration} filename="amara-and-daniel.ics"/><figure className="ceremony-photo"><img src="/templates/garden-letter/garden-ceremony.webp" alt="White floral garden aisle and ceremony arch with wooden chairs" width="1600" height="1066" loading="lazy"/><figcaption>Garden ceremony inspiration</figcaption></figure></div>
    <ol className="schedule" aria-label="Order of events">{schedule.map(item=><li key={item.time}><time dateTime={item.time}>{item.time}</time><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol>
   </div></section>
   <section id="details" className="section details"><div><h2>Make yourself <br/>at home</h2><p className="lead">A few things to help you enjoy the day.</p></div><div className="detail-grid"><article><h3>Getting there</h3><p>Allow extra travel time for the afternoon. Please arrive by 14:30 so everyone can be seated before the ceremony. Parking will be available at the venue.</p></article><article><h3>What to wear</h3><p>Garden formal. Natural tones and comfortable shoes work beautifully on the lawn. We recommend a light layer for the evening.</p></article><article><h3>Our gift to each other</h3><p>Your company is more than enough. If you would like to celebrate with a gift, a handwritten note is always welcome.</p></article><article><h3>Food and accessibility</h3><p>Let us know about dietary requirements or accessibility needs in your RSVP so we can plan thoughtfully.</p></article></div></section>
   <section className="section faq"><div><h2>Good to know</h2><p>Everything else you might be wondering.</p></div><div className="questions">{questions.map(([question,answer])=><details key={question}><summary>{question}<svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none"><path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></summary><p>{answer}</p></details>)}</div></section>
   <section id="rsvp" className="rsvp"><div className="section rsvp-inner"><div className="rsvp-intro"><h2>Will you celebrate with us?</h2><p className="lead">Kindly respond by <time dateTime="2027-09-18">18 September 2027</time>.</p><p>Prepare your response and share it with your hosts.</p><p className="rsvp-signature">With love,<br/>Amara &amp; Daniel</p></div><RsvpForm/></div></section>
  </main>
  <footer><p>Amara &amp; Daniel</p><a href="#main">Back to top <Arrow/></a></footer>
 </div>;
}
