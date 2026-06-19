const FOOTER_COLS = [
  {
    title: 'Our Project',
    links: [
      { label: 'FLNG Project', href: '#flng' },
      { label: 'Overview',     href: '#flng' },
      { label: 'Technology',   href: '#flng' },
      { label: 'Location',     href: '#flng' },
    ],
  },
  {
    title: 'Our Business',
    links: [
      { label: 'Gas Processing',    href: '#business' },
      { label: 'LNG Export',        href: '#business' },
      { label: 'Gas Aggregation',   href: '#business' },
      { label: 'Midstream',         href: '#business' },
      { label: 'Energy Transition', href: '#business' },
    ],
  },
  {
    title: 'About Us',
    links: [
      { label: 'About',            href: '#about'  },
      { label: 'Vision & Mission', href: '#about'  },
      { label: 'Values',           href: '#values' },
      { label: 'Leadership',       href: '#why'    },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Contact Us',          href: '#contact' },
      { label: 'Supplier Inquiries',  href: '#contact' },
      { label: 'Press Inquiries',     href: '#contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo" style={{ marginBottom: 16 }}>
              <img src="/transparent-logo.png" alt="Vireon Energy" className="nav-logo-img" />
              VIREON ENERGY
            </div>
            <p className="footer-tagline">
              Unlocking Africa's natural gas potential through world-class FLNG infrastructure
              and sustainable energy development.
            </p>
          </div>
          {FOOTER_COLS.map((col, i) => (
            <div key={i} className="footer-col">
              <h4>{col.title}</h4>
              {col.links.map((link, j) => (
                <a key={j} href={link.href}>{link.label}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2026 Vireon Energy Limited. All Rights Reserved. Made by Oluwanifemi</span>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
