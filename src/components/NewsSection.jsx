import { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import NewsModal from './NewsModal';

function ArrowRight() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="1" y1="7" x2="12" y2="7" />
      <polyline points="8,3 12,7 8,11" />
    </svg>
  );
}

const ARTICLES = [
  {
    tag: 'Industry',
    title: "Nigeria's Decade of Gas: How FLNG is Reshaping Africa's Energy Exports",
    img: '/refinery05.jpg',
    date: 'May 14, 2026',
    author: 'Editorial Team, Vireon Energy',
    readTime: '6 min read',
    body: [
      {
        type: 'paragraph',
        text: "Nigeria sits atop one of the world's largest proven natural gas reserves — an estimated 209 trillion cubic feet that has for decades remained frustratingly out of reach. Stranded in deep offshore fields, associated with oil wells and routinely flared, or locked behind infrastructure that never materialised, this vast resource has long represented Africa's greatest untapped energy opportunity.",
      },
      {
        type: 'heading',
        text: 'A Policy Moment Becomes a Market Signal',
      },
      {
        type: 'paragraph',
        text: "The Nigerian government's Decade of Gas initiative, launched in 2021 and now entering its most critical implementation phase, has reframed this challenge as a national priority. The policy framework targets a dramatic reduction in routine gas flaring, an increase in domestic gas utilisation, and the acceleration of LNG export infrastructure — signalling to global investors that Nigeria is serious about monetising its hydrocarbon estate.",
      },
      {
        type: 'quote',
        text: '"Floating LNG is not simply a technology choice — it is a sovereign strategy. It allows Nigeria to turn a resource problem into a revenue stream without waiting for onshore infrastructure that may take a generation to build."',
      },
      {
        type: 'heading',
        text: 'Why Floating LNG Changes the Equation',
      },
      {
        type: 'paragraph',
        text: "Traditional onshore LNG terminals require billions of dollars in pipeline networks, land acquisition, and civil infrastructure — timelines that stretch across political cycles and financing rounds. Floating LNG (FLNG) vessels sidestep these constraints entirely. Moored directly above a gas field, they liquefy gas offshore and load it onto LNG carriers for direct export, compressing a 10-year infrastructure programme into a 4-to-6-year project schedule.",
      },
      {
        type: 'paragraph',
        text: "For West Africa's Niger Delta — where onshore land rights are contested, community relations are complex, and security considerations are ever-present — the FLNG model offers a geopolitically elegant solution. The vessel remains on open water, reducing land exposure and concentrating operations within a controlled maritime zone.",
      },
      {
        type: 'heading',
        text: "Vireon's Position at the Vanguard",
      },
      {
        type: 'paragraph',
        text: "Vireon Energy's 120 MMSCFD FLNG project in the Bonny–Brass offshore corridor is among the most advanced indigenous FLNG developments on the continent. Designed to produce 0.85 MTPA of LNG alongside LPG and condensate, the project is structured to serve both international offtakers and Nigeria's growing domestic gas demand.",
      },
      {
        type: 'paragraph',
        text: "As European buyers accelerate their pivot away from Russian pipeline gas and Asian demand for LNG continues its structural rise, Nigerian FLNG capacity could not be arriving at a more opportune moment. Vireon Energy is positioning Nigeria not merely as a gas owner, but as a reliable, technically credible LNG exporter for the next generation.",
      },
    ],
  },
  {
    tag: 'Company',
    title: 'Vireon Energy Advances FLNG Project in the Bonny–Brass Corridor',
    img: '/refinery06.jpg',
    date: 'April 3, 2026',
    author: 'Communications Office, Vireon Energy',
    readTime: '4 min read',
    body: [
      {
        type: 'paragraph',
        text: "Vireon Energy Limited has announced significant progress on its flagship 120 MMSCFD Floating LNG project, with key engineering milestones reached and commercial discussions with international offtakers advancing to term-sheet stage. The project, located in the strategically important Bonny–Brass offshore corridor of the Niger Delta, is now moving from concept definition into front-end engineering and design (FEED).",
      },
      {
        type: 'heading',
        text: 'Engineering Milestones',
      },
      {
        type: 'paragraph',
        text: "The company has completed a comprehensive pre-FEED study confirming the technical viability of deploying a proven FLNG hull configuration in the target operating area. Environmental and social impact assessments are underway in consultation with host communities, the Nigerian Upstream Petroleum Regulatory Commission (NUPRC), and relevant state agencies. Marine surveys of the proposed mooring location have been concluded with results confirming favourable seabed conditions.",
      },
      {
        type: 'quote',
        text: '"We have moved from concept to conviction. Every technical study we have completed has strengthened our confidence in this project. We are building something that Nigeria will be proud of — and that global LNG markets will depend on."',
      },
      {
        type: 'heading',
        text: 'Commercial Progress',
      },
      {
        type: 'paragraph',
        text: "On the commercial front, Vireon Energy has held advanced discussions with three international energy trading houses regarding long-term offtake agreements for the project's LNG output. Preliminary term sheets covering approximately 60% of projected capacity have been exchanged, representing a significant de-risking milestone for project financing. The company is also in dialogue with development finance institutions (DFIs) regarding senior debt facilities.",
      },
      {
        type: 'heading',
        text: 'Local Content and Community Engagement',
      },
      {
        type: 'paragraph',
        text: "True to its commitment to Nigeria's Local Content Act, Vireon Energy has established a dedicated Nigerian Content Development plan, targeting a minimum 40% local content across EPC contracting and procurement. Community liaison teams are actively engaged with riverine communities in the Bonny and Brass local government areas, with a community development framework under negotiation that will direct a portion of project revenues into local infrastructure, education, and health programmes.",
      },
      {
        type: 'paragraph',
        text: "The project remains on track for Final Investment Decision (FID) in 2027, with first LNG production targeted for 2030. Vireon Energy will provide further updates as FEED progresses.",
      },
    ],
  },
  {
    tag: 'Insight',
    title: 'Gas Monetization as an Economic Growth Driver for the Niger Delta',
    img: '/refinery08.jpg',
    date: 'March 19, 2026',
    author: 'Research & Strategy, Vireon Energy',
    readTime: '7 min read',
    body: [
      {
        type: 'paragraph',
        text: "The Niger Delta is one of the most resource-rich regions on earth — and one of the most economically paradoxical. Despite sitting atop billions of dollars in hydrocarbon wealth, the nine states of the Niger Delta collectively register some of Nigeria's highest rates of unemployment, lowest indices of human development, and most acute infrastructure deficits. This paradox — the resource curse in its most visible form — is precisely what effective gas monetization has the potential to dismantle.",
      },
      {
        type: 'heading',
        text: 'From Flares to Revenues',
      },
      {
        type: 'paragraph',
        text: "Every day, across Nigeria's onshore and shallow-water oilfields, enormous volumes of associated natural gas are burned at the wellhead — flared into the atmosphere as a waste product of oil production. The World Bank estimates that Nigeria flares more gas annually than the entire domestic gas consumption of sub-Saharan Africa combined. Each flare stack represents not merely an environmental failure, but a fiscal one: gas that could be sold is instead destroyed.",
      },
      {
        type: 'quote',
        text: '"Gas monetization is not an energy policy — it is an economic development policy. The revenue streams, the jobs, the industrial feedstocks, the power generation capacity — all of it flows from the decision to treat gas as a commodity rather than a nuisance."',
      },
      {
        type: 'heading',
        text: 'The Multiplier Effect of LNG Infrastructure',
      },
      {
        type: 'paragraph',
        text: "A single FLNG project of 120 MMSCFD capacity generates economic activity across multiple tiers. During construction and commissioning, the project directly employs thousands of engineers, fabricators, marine operators, and logistics personnel. Indirectly, it stimulates demand for catering, accommodation, transport, materials, and professional services — much of which can and should be sourced from within Nigeria.",
      },
      {
        type: 'paragraph',
        text: "During operations, the project's output touches every link in the value chain: LNG exported to premium global markets generates foreign exchange; LPG extracted as a by-product feeds Nigeria's cooking fuel market, reducing deforestation driven by charcoal dependence; condensate provides feedstock for domestic refining. The fiscal revenues — royalties, taxes, and government profit shares — flow into federal and state accounts, funding the public services that decades of oil revenue mismanagement have failed to deliver.",
      },
      {
        type: 'heading',
        text: 'A Generational Opportunity',
      },
      {
        type: 'paragraph',
        text: "Nigeria's gas reserves are estimated to last well beyond the next century at current depletion rates. Unlike oil, whose long-term demand trajectory is increasingly uncertain in a decarbonising world, natural gas occupies a pivotal role in the global energy transition — serving as the bridge fuel that enables developing economies to industrialise while the world builds out renewable capacity.",
      },
      {
        type: 'paragraph',
        text: "Vireon Energy's mission is grounded in this conviction. By commercialising stranded gas through technically proven, financially structured FLNG infrastructure, we are not simply building an energy project — we are constructing one of the most consequential economic assets the Niger Delta has ever seen. The opportunity is generational. The time to act is now.",
      },
    ],
  },
];

export default function NewsSection() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <>
      <section className="news-section" id="news">
        <div className="container">
          <div className="news-header">
            <div>
              <ScrollReveal>
                <div className="section-label">Insights</div>
                <h2 className="section-headline">News & Insights</h2>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={100}>
              <button className="btn-outline" style={{ padding: '12px 26px', fontSize: 12 }}>
                View All <ArrowRight />
              </button>
            </ScrollReveal>
          </div>
          <div className="news-grid">
            {ARTICLES.map((a, i) => (
              <ScrollReveal key={i} delay={i * 100} className="news-card">
                <div className="news-img">
                  <img src={a.img} alt={a.title} />
                </div>
                <div className="news-content">
                  <span className="news-tag">{a.tag}</span>
                  <h3>{a.title}</h3>
                  <div className="news-meta">{a.date} · {a.readTime}</div>
                  <button className="news-link" onClick={() => setActiveArticle(a)}>
                    Read More <ArrowRight />
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {activeArticle && (
        <NewsModal article={activeArticle} onClose={() => setActiveArticle(null)} />
      )}
    </>
  );
}
