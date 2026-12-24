import { completedTemplates } from '@/lib/catalog';
import './portfolio.css';

export default function CollectionPage() {
 return <div className="portfolio">
   <a className="skip" href="#main">Skip to collection</a>
   <header><strong>Wedding Invitations</strong><a href="#collection">The collection</a></header>
   <main id="main">
    <section className="intro"><h1>Every love story deserves its own design</h1><p>Thoughtfully composed invitation websites for celebrations of every kind. Discover a design that feels unmistakably yours.</p></section>
    <section id="collection" aria-label="Invitation collection" className="grid">
      {completedTemplates.map(template => <a key={template.id} className="card" href={`/${template.path}`}>
        {template.image && <div className="card-preview"><img src={template.image} alt={`${template.title} invitation artwork`} width="1000" height="1000" /></div>}
        <h2>{template.title}</h2><p>{template.description}</p><small>Explore invitation</small>
      </a>)}
    </section>
   </main>
   <footer>Designed for meaningful celebrations</footer>
 </div>;
}
