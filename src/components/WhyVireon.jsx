import ScrollReveal from './ScrollReveal';

const FEATURES = [
  {
    label: 'Technology',
    title: 'Proven FLNG Technology',
    desc: 'Leveraging globally tested floating liquefaction technology for reduced cost and faster deployment. Our approach eliminates the need for onshore infrastructure, enabling gas monetization where traditional methods are uneconomical.',
    img: '/refinery02.jpg',
    alt: 'FLNG Technology — Offshore Platform',
  },
  {
    label: 'Leadership',
    title: 'Indigenous Leadership, Global Standards',
    desc: 'Local expertise combined with international technical partnerships, world-class governance, and robust ESG standards. Vireon Energy brings deep Nigerian industry knowledge with the rigour and transparency demanded by global capital markets.',
    img: '/refinery03.jpg',
    alt: 'Leadership & Governance',
    reverse: true,
  },
  {
    label: 'National Alignment',
    title: "Nigeria's Decade of Gas",
    desc: "Directly aligned with national policy to reduce gas flaring, increase LNG exports, and drive industrial growth. Vireon Energy is positioned at the heart of Nigeria's energy transformation — turning policy ambition into infrastructure reality.",
    img: '/refinery04.jpg',
    alt: 'Nigeria Gas Infrastructure',
  },
];

export default function WhyVireon() {
  return (
    <section className="features-section" id="why">
      <div className="container">
        <ScrollReveal>
          <div className="section-label">Why Vireon</div>
          <h2 className="section-headline" style={{ marginBottom: 20 }}>Our Competitive Advantage</h2>
        </ScrollReveal>
        {FEATURES.map((f, i) => (
          <div key={i} className={`feature-row${f.reverse ? ' reverse' : ''}`}>
            <ScrollReveal className="feature-text" delay={100}>
              <div className="section-label">{f.label}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </ScrollReveal>
            <ScrollReveal className="feature-image-wrap" delay={200}>
              <div className="feature-image">
                <img src={f.img} alt={f.alt} />
              </div>
            </ScrollReveal>
          </div>
        ))}
      </div>
    </section>
  );
}
