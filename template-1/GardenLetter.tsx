import RsvpForm from '@/components/RsvpForm';
import CalendarExport from '@/components/CalendarExport';
import { Arrow } from '@/components/Arrow';
import { celebration, schedule, questions } from './content';
import './style.css';

export default function GardenLetter() {
 return <div className="garden-letter">
  <a className="skip" href="#main">Skip to invitation</a>
  <header className="topbar"><a className="monogram" href="/" aria-label="Wedding invitation collection">A <span>&amp;</span> D</a><nav aria-label="Invitation navigation"><a href="#story">Our story</a><a href="#celebration">The celebration</a><a href="#details">Guest details</a><a className="nav-rsvp" href="#rsvp">RSVP</a></nav></header>
  <main id="main">
   <section className="hero">
    <div className="hero-copy"><p className="date">Saturday, 16 October 2027 · Cape Town</p><h1>Amara<br/><span>&amp;</span> Daniel</h1><p className="welcome">Together with our families, we invite you to share in a day filled with love, good food and the people who mean the most to us.</p><a className="button" href="#rsvp">Respond to our invitation <Arrow/></a></div>
    <div className="hero-art"><img src="/templates/garden-letter/garden-illustration.svg" alt="Botanical illustration framing a golden sun over a leafy garden" width="1000" height="1000" fetchPriority="high"/></div>
   </section>
   <section id="story" className="story section"><div><h2>Love, in the little things</h2><p className="lead">From an unexpected first meeting to a thousand ordinary moments, the best part of our story has always been sharing it.</p></div><div><p>We met on a summer afternoon, when a conversation about books turned into an evening we didn't want to end. Since then we have built a life around slow Sundays, long walks and making room for the people we love.</p><p>This October, we are bringing our favourite people together to celebrate the next chapter. Come as you are, stay a little longer, and make the day yours too.</p></div></section>
   <section id="celebration" className="celebration"><div className="section celebration-inner">
    <div><h2>The celebration</h2><p className="lead">A garden ceremony, a shared table and a night under the stars.</p><p>Saturday, 16 October 2027<br/>The Olive Garden Estate, Cape Town</p><CalendarExport event={celebration} filename="amara-and-daniel.ics"/></div>
    <ol className="schedule">{schedule.map(item=><li key={item.time}><time>{item.time}</time><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol>
   </div></section>
   <section id="details" className="section details"><div><h2>Make yourself at home</h2><p className="lead">A few things to help you enjoy the day.</p></div><div className="detail-grid"><article><h3>Getting there</h3><p>Allow extra travel time for the afternoon. Please arrive by 14:30 so everyone can be seated before the ceremony. Parking will be available at the venue.</p></article><article><h3>What to wear</h3><p>Garden formal. Natural tones and comfortable shoes work beautifully on the lawn. We recommend a light layer for the evening.</p></article><article><h3>Our gift to each other</h3><p>Your company is more than enough. If you would like to celebrate with a gift, a handwritten note is always welcome.</p></article><article><h3>Food and accessibility</h3><p>Let us know about dietary requirements or accessibility needs in your RSVP so we can plan thoughtfully.</p></article></div></section>
   <section className="section faq"><div><h2>Good to know</h2><p>Everything else you might be wondering.</p></div><div className="questions">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
   <section id="rsvp" className="rsvp section"><div><h2>Will you celebrate with us?</h2><p className="lead">Kindly respond by 18 September 2027.</p><p>Prepare your response and share it with your hosts.</p></div><RsvpForm/></section>
  </main>
  <footer><p>With love, Amara &amp; Daniel</p><a href="/">Discover more invitation designs <Arrow/></a></footer>
 </div>;
}
