import ScrollReveal from './ScrollReveal';
import AnimatedCounter from './AnimatedCounter';

function FlameIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22c-4-2.5-6-5.5-6-9 0-4 3-7 4-8 .5 2 2 3 3 3 1-2 1.5-4 1-6 3 2 5 5.5 5 9 0 4.5-3 8.5-7 11z" />
    </svg>
  );
}
function ShipIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18l2-4h14l2 4" />
      <path d="M5 14V8h4l3-4 3 4h4v6" />
      <path d="M2 21c2-1 4-1 6 0s4 1 6 0 4-1 6 0" />
    </svg>
  );
}
function MoleculeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <line x1="12" y1="8.5" x2="7.5" y2="15.5" />
      <line x1="12" y1="8.5" x2="16.5" y2="15.5" />
    </svg>
  );
}
function PipelineIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h6v4H4z" />
      <path d="M14 6h6v4h-6z" />
      <path d="M4 14h6v4H4z" />
      <path d="M14 14h6v4h-6z" />
      <line x1="10" y1="8" x2="14" y2="8" />
      <line x1="7" y1="10" x2="7" y2="14" />
      <line x1="17" y1="10" x2="17" y2="14" />
    </svg>
  );
}
function InfinityIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 12c-2-2.5-4-4-6-4-2.2 0-4 1.8-4 4s1.8 4 4 4c2 0 4-1.5 6-4z" />
      <path d="M12 12c2 2.5 4 4 6 4 2.2 0 4-1.8 4-4s-1.8-4-4-4c-2 0-4 1.5-6 4z" />
    </svg>
  );
}

const STATS = [
  {
    Icon: FlameIcon,
    render: () => <AnimatedCounter end={120} duration={2000} />,
    label: 'MMSCFD\nGas Processing Capacity',
  },
  {
    Icon: ShipIcon,
    render: () => <AnimatedCounter end={85} duration={2000} prefix="0." />,
    label: 'MTPA\nLNG Production Output',
  },
  {
    Icon: MoleculeIcon,
    render: () => <AnimatedCounter end={3} duration={1500} />,
    label: 'Core By-Products\nLNG · LPG · Condensate',
  },
  {
    Icon: PipelineIcon,
    render: () => <AnimatedCounter end={6} duration={1500} />,
    label: 'Core Business\nVerticals',
  },
  {
    Icon: InfinityIcon,
    render: () => <span style={{ fontSize: '1.15em' }}>∞</span>,
    label: 'Stranded Gas\nUnlocked',
  },
];

export default function StatsBar() {
  return (
    <section className="stats-bar" id="stats">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <ScrollReveal key={i} delay={i * 100} className="stat-card">
              <div className="stat-icon"><stat.Icon /></div>
              <div className="stat-number">{stat.render()}</div>
              <div className="stat-label">{stat.label}</div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
