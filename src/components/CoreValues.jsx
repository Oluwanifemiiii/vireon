import ScrollReveal from './ScrollReveal';

const VALUES = [
  {
    label: 'Safety',
    icon: (
      <svg className="v-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 2l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V5l7-3z" />
        <path d="M7.5 10l2 2 3.5-4" />
      </svg>
    ),
  },
  {
    label: 'Integrity',
    icon: (
      <svg className="v-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="14" height="12" rx="1.5" />
        <path d="M7 5V3.5a3 3 0 016 0V5" />
        <circle cx="10" cy="11" r="1.5" />
        <line x1="10" y1="12.5" x2="10" y2="14" />
      </svg>
    ),
  },
  {
    label: 'Innovation',
    icon: (
      <svg className="v-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 16h4" />
        <path d="M8.5 18h3" />
        <path d="M10 2a5.5 5.5 0 013 10.1V14H7v-1.9A5.5 5.5 0 0110 2z" />
      </svg>
    ),
  },
  {
    label: 'Sustainability',
    icon: (
      <svg className="v-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 17c2.5-5 7.5-7.5 13-7.5-2.5 5-7.5 7.5-13 7.5z" />
        <path d="M5 17c0-5 1.5-8.5 5-11" />
      </svg>
    ),
  },
  {
    label: 'Excellence',
    icon: (
      <svg className="v-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="10,2 12.5,7 18,7.8 14,11.7 15,17 10,14.5 5,17 6,11.7 2,7.8 7.5,7" />
      </svg>
    ),
  },
  {
    label: 'Partnership',
    icon: (
      <svg className="v-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10l4-4 3 2 3-2 4 4" />
        <path d="M3 10c0 4 3.5 7 7 7s7-3 7-7" />
      </svg>
    ),
  },
];

export default function CoreValues() {
  return (
    <section className="values-section" id="values">
      <div className="container">
        <ScrollReveal>
          <div className="values-header">
            <div className="section-label">Our Values</div>
            <h2 className="section-headline">The Principles That Guide Us</h2>
          </div>
        </ScrollReveal>
        <div className="values-grid">
          {VALUES.map((v, i) => (
            <ScrollReveal key={i} delay={i * 70} className="value-pill">
              {v.icon}
              <span className="v-label">{v.label}</span>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
