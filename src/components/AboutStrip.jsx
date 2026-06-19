import ScrollReveal from './ScrollReveal';

export default function AboutStrip() {
  return (
    <section className="about-strip" id="about">
      <div className="container">
        <div className="about-inner">
          <ScrollReveal>
            <blockquote className="about-quote">
              Africa's Leading Indigenous Gas Infrastructure Developer
            </blockquote>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="about-text">
              Vireon Energy Limited is a Nigerian energy company focused on commercializing
              stranded gas resources through cutting-edge FLNG technology, LNG export, gas
              processing, and clean energy transition solutions. We are building world-class
              infrastructure to unlock Africa's vast natural gas reserves — directly supporting
              Nigeria's Decade of Gas agenda and driving sustainable economic growth across the
              Niger Delta and beyond.
            </p>
            <div className="gold-divider" />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
