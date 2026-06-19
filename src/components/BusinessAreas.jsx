import ScrollReveal from './ScrollReveal';

function IconFLNG() {
  return (
    <svg className="biz-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="22" width="28" height="10" rx="2" />
      <path d="M12 22v-6h8v6" />
      <path d="M24 22v-8h6v8" />
      <path d="M4 35c3-1.5 6-1.5 9 0s6 1.5 9 0 6-1.5 9 0 6 1.5 9 0" />
      <line x1="16" y1="16" x2="16" y2="10" />
    </svg>
  );
}
function IconExport() {
  return (
    <svg className="biz-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="22" r="14" />
      <ellipse cx="22" cy="22" rx="7" ry="14" />
      <line x1="8" y1="22" x2="36" y2="22" />
      <path d="M10 15h24" />
      <path d="M10 29h24" />
    </svg>
  );
}
function IconProcess() {
  return (
    <svg className="biz-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="22" r="8" />
      <circle cx="22" cy="22" r="3" />
      <path d="M22 8v4" /><path d="M22 32v4" />
      <path d="M8 22h4" /><path d="M32 22h4" />
      <path d="M12.1 12.1l2.8 2.8" /><path d="M29.1 29.1l2.8 2.8" />
      <path d="M12.1 31.9l2.8-2.8" /><path d="M29.1 14.9l2.8-2.8" />
    </svg>
  );
}
function IconAggregation() {
  return (
    <svg className="biz-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="22" r="4" />
      <circle cx="10" cy="10" r="3" />
      <circle cx="34" cy="10" r="3" />
      <circle cx="10" cy="34" r="3" />
      <circle cx="34" cy="34" r="3" />
      <line x1="13" y1="13" x2="19" y2="19" />
      <line x1="25" y1="19" x2="31" y2="13" />
      <line x1="13" y1="31" x2="19" y2="25" />
      <line x1="25" y1="25" x2="31" y2="31" />
    </svg>
  );
}
function IconMidstream() {
  return (
    <svg className="biz-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 14h10v6H8z" />
      <path d="M26 14h10v6H26z" />
      <line x1="18" y1="17" x2="26" y2="17" />
      <path d="M14 20v10" />
      <path d="M30 20v10" />
      <circle cx="14" cy="32" r="3" />
      <circle cx="30" cy="32" r="3" />
    </svg>
  );
}
function IconTransition() {
  return (
    <svg className="biz-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="16" r="8" />
      <path d="M16 22c-4 3-6 7-6 10h24c0-3-2-7-6-10" />
      <line x1="22" y1="8" x2="22" y2="4" />
      <line x1="28" y1="10" x2="31" y2="7" />
      <line x1="16" y1="10" x2="13" y2="7" />
      <line x1="30" y1="16" x2="34" y2="16" />
      <line x1="14" y1="16" x2="10" y2="16" />
    </svg>
  );
}

const CARDS = [
  { Icon: IconFLNG, title: 'Floating LNG (FLNG) Development', desc: 'Cost-effective offshore liquefaction solutions enabling rapid commercialization of stranded and associated gas reserves.' },
  { Icon: IconExport, title: 'LNG Export Projects', desc: 'Global LNG supply to domestic and international markets, connecting Nigerian gas to premium demand centres worldwide.' },
  { Icon: IconProcess, title: 'Gas Processing & Monetization', desc: 'Transforming raw natural gas into high-value commercial products — driving revenue and reducing wasteful flaring.' },
  { Icon: IconAggregation, title: 'Gas Aggregation & Infrastructure', desc: "Midstream connectivity and aggregation solutions across Nigeria's gas value chain, bridging supply with demand." },
  { Icon: IconMidstream, title: 'Midstream Energy Development', desc: "Strategic infrastructure for gas transport, storage, and distribution — backbone of Nigeria's energy future." },
  { Icon: IconTransition, title: 'Energy Transition & Low-Carbon Solutions', desc: "Supporting Nigeria's clean energy future through gas-to-power, carbon reduction, and sustainable development initiatives." },
];

export default function BusinessAreas() {
  return (
    <section className="business-section" id="business">
      <div className="container">
        <ScrollReveal>
          <div className="business-header">
            <div className="section-label">What We Do</div>
            <h2 className="section-headline">A Full-Value-Chain Gas Business</h2>
          </div>
        </ScrollReveal>
        <div className="business-grid">
          {CARDS.map((card, i) => (
            <ScrollReveal key={i} delay={i * 80} className="biz-card">
              <card.Icon />
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
