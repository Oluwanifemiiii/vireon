import { useState } from 'react';
import ScrollReveal from './ScrollReveal';

const TABS = [
  {
    id: 'overview',
    label: 'Overview',
    content: (
      <div>
        <h4>Project Scope & Objectives</h4>
        <p>
          The Vireon FLNG Project is a landmark gas monetization initiative located in the
          Bonny–Brass offshore corridor of the Niger Delta. Designed to process 120 MMSCFD of
          natural gas, the project will produce approximately 0.85 MTPA of LNG alongside
          valuable by-products including LPG and condensate.
        </p>
        <p style={{ marginTop: 12 }}>
          The project addresses Nigeria's critical need to commercialize stranded gas resources
          while significantly reducing routine gas flaring — transforming wasted resources into
          high-value export products and domestic energy supply.
        </p>
      </div>
    ),
  },
  {
    id: 'technology',
    label: 'Technology',
    content: (
      <div>
        <h4>Proven FLNG Technology</h4>
        <p>
          The project leverages proven Floating LNG (FLNG) technology — a cost-effective,
          scalable approach to offshore gas liquefaction. FLNG vessels eliminate the need for
          extensive onshore processing facilities and pipeline infrastructure, enabling faster
          deployment timelines and a reduced environmental footprint.
        </p>
        <p style={{ marginTop: 12 }}>
          This technology has been successfully deployed across multiple global projects,
          providing Vireon Energy with a proven, de-risked pathway to commercialize Nigeria's
          offshore gas reserves at scale.
        </p>
      </div>
    ),
  },
  {
    id: 'location',
    label: 'Location',
    content: (
      <div>
        <h4>Bonny–Brass Offshore Corridor</h4>
        <p>
          Strategically positioned in the Bonny–Brass offshore corridor within Nigeria's
          prolific Niger Delta basin, the project benefits from proximity to abundant proven
          natural gas reserves and established maritime export routes.
        </p>
        <p style={{ marginTop: 12 }}>
          The location provides direct access to international shipping lanes for LNG export
          to European, Asian, and emerging markets — while also serving Nigeria's growing
          domestic gas demand.
        </p>
      </div>
    ),
  },
  {
    id: 'products',
    label: 'Products',
    content: (
      <div>
        <h4>Output Products</h4>
        <ul>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>LNG (Liquefied Natural Gas)</strong>
            {' '}— Primary product for domestic and international markets, approximately 0.85 MTPA
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>LPG (Liquefied Petroleum Gas)</strong>
            {' '}— For domestic cooking fuel, industrial applications, and petrochemical feedstock
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Condensate</strong>
            {' '}— Light hydrocarbon liquids for refining and export
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'partners',
    label: 'Partners',
    content: (
      <div>
        <h4>Strategic Partnerships</h4>
        <p>
          The project is being developed in collaboration with key Nigerian government agencies,
          development finance institutions (DFIs), international EPC contractors, and established
          global energy trading companies.
        </p>
        <p style={{ marginTop: 12 }}>
          Vireon Energy is committed to local content development, technology transfer, and
          meaningful partnership with Nigerian stakeholders — ensuring the project delivers
          lasting economic value to host communities and the nation.
        </p>
      </div>
    ),
  },
];

export default function FLNGProject() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <section className="flng-section" id="flng">
      <div className="container">
        <ScrollReveal>
          <div className="section-label">Our Project</div>
        </ScrollReveal>
        <div className="flng-grid">
          <div>
            <ScrollReveal>
              <h2 className="flng-headline">
                120 MMSCFD Floating LNG Project — Bonny–Brass Offshore Corridor, Niger Delta
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="flng-body">
                The project is designed to produce approximately 0.85 MTPA of LNG, alongside
                LPG and condensate by-products, for both domestic and international markets. It
                leverages proven FLNG technology for a cost-effective, scalable gas
                commercialization solution.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="tabs-nav" role="tablist">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="tab-content" key={activeTab} role="tabpanel">
                {TABS.find((t) => t.id === activeTab)?.content}
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={250}>
            <div className="flng-image">
              <img src="/refinery01.jpg" alt="FLNG Vessel — Offshore Gas Infrastructure" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
