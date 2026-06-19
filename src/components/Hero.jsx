export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Video background */}
      <video
        className="hero-video"
        src="/refinery07.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      {/* Dark overlay */}
      <div className="hero-overlay" />

      {/* Subtle geometric decorations on top */}
      <svg
        className="hero-geo"
        style={{ top: '15%', right: '8%', opacity: 0.12 }}
        width="200" height="200" viewBox="0 0 200 200"
      >
        <polygon
          points="100,10 190,60 190,140 100,190 10,140 10,60"
          fill="none"
          stroke="#0ECB81"
          strokeWidth="1"
        />
      </svg>
      <svg
        className="hero-geo"
        style={{ bottom: '20%', left: '5%', opacity: 0.08 }}
        width="160" height="160" viewBox="0 0 160 160"
      >
        <circle cx="80" cy="80" r="75" fill="none" stroke="#0ECB81" strokeWidth="0.8" />
        <circle cx="80" cy="80" r="55" fill="none" stroke="#06B6D4" strokeWidth="0.5" />
      </svg>

      <div className="hero-content">
        <h1 className="hero-headline">
          Unlocking Africa's Natural Gas Potential
        </h1>
        <p className="hero-sub">
          Vireon Energy is developing world-class FLNG and gas monetization infrastructure
          across Nigeria's natural gas value chain — powering energy security, reducing gas
          flaring, and driving sustainable growth.
        </p>
        <div className="hero-ctas">
          <a href="#flng" className="btn-gold">Explore Our Project</a>
          <a href="#about" className="btn-outline">Learn About Us</a>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
