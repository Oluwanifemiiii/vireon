import { useState, useEffect, useRef } from 'react';

const NAV_ITEMS = [
  {
    label: 'Our Project',
    items: [
      { label: 'FLNG Project',                    href: '#flng' },
      { label: 'Overview',                         href: '#flng' },
      { label: 'Technology',                       href: '#flng' },
      { label: 'Location — Bonny–Brass Corridor',  href: '#flng' },
    ],
  },
  {
    label: 'Our Business',
    items: [
      { label: 'Gas Processing',    href: '#business' },
      { label: 'LNG Export',        href: '#business' },
      { label: 'Gas Aggregation',   href: '#business' },
      { label: 'Midstream',         href: '#business' },
      { label: 'Energy Transition', href: '#business' },
    ],
  },
  {
    label: 'About Us',
    items: [
      { label: 'About',            href: '#about'  },
      { label: 'Vision & Mission', href: '#about'  },
      { label: 'Values',           href: '#values' },
      { label: 'Leadership',       href: '#why'    },
    ],
  },
  { label: 'News & Insights', href: '#news' },
];

export default function Navigation() {
  const [openDD, setOpenDD] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDD(null);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const toggleDD = (idx) => setOpenDD(openDD === idx ? null : idx);

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} ref={navRef}>
      <div className="nav-inner">
        <a href="#" className="nav-logo">
          <img src="/transparent-logo.png" alt="Vireon Energy" className="nav-logo-img" />
          VIREON <span>ENERGY</span>
        </a>

        <ul className={`nav-links${mobileOpen ? ' mobile-open' : ''}`}>
          {NAV_ITEMS.map((item, i) => (
            <li key={i} className={`nav-item${openDD === i ? ' open' : ''}`}>
              {item.items ? (
                <>
                  <button
                    onClick={() => toggleDD(i)}
                    onMouseEnter={() => { if (window.innerWidth > 1024) setOpenDD(i); }}
                  >
                    {item.label}
                    <svg className="nav-chevron" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M2 3.5L5 6.5L8 3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div
                    className="nav-dropdown"
                    onMouseLeave={() => { if (window.innerWidth > 1024) setOpenDD(null); }}
                  >
                    {item.items.map((sub, j) => (
                      <a
                        key={j}
                        href={sub.href}
                        onClick={() => { setMobileOpen(false); setOpenDD(null); }}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <a href={item.href || '#'} onClick={() => setMobileOpen(false)}>{item.label}</a>
              )}
            </li>
          ))}
          <li className="nav-item">
            <a href="#contact" className="nav-cta" onClick={() => setMobileOpen(false)}>Contact Us</a>
          </li>
        </ul>

        <button
          className={`nav-hamburger${mobileOpen ? ' open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
