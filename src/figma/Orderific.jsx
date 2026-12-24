// Content and assets from Figma HTGPw4wOrTMg6yLfIgRfnL, node 27:1114.
import React from 'react';
import CaseOutcome, { CaseReflection } from '../CaseOutcome';
import InkInterfaceCarousel from '../InkInterfaceCarousel';
import { ExpandableImage } from '../LegacyPortfolio';
import { PortfolioHeader, Showcase, NextProject, CaseStudyLayout } from '../PortfolioShared';

const interfaces = [
  { src: '/showcase/orderific-reviews.webp', title: 'Reviews', alt: 'Orderific review tables with filters, status labels and row actions', description: 'Filters, review status and actions use shared table rules.' },
  { src: '/showcase/orderific-loyalty.webp', title: 'Loyalty', alt: 'Orderific loyalty setup with reward-type cards and points-system fields', description: 'Choice cards and form fields support loyalty-program setup.' },
  { src: '/showcase/orderific-qr.webp', title: 'QR designer', alt: 'Orderific QR designer with template, pattern, colour, marker and logo controls', description: 'Template, pattern, colour and logo controls in one screen.' },
  { src: '/showcase/orderific-pricing.webp', title: 'Pricing', alt: 'Orderific Starter, Pro and Multi Outlet plan cards with features and actions', description: 'Shared cards compare plans, features and primary actions.' },
];

function Heading({ title, children, id }) {
  return <div className="orderific-section-heading"><h2 id={id} tabIndex={id ? -1 : undefined}>{title}</h2>{children && <p>{children}</p>}</div>;
}

function Note({ title, children, level = 'h3' }) {
  const Tag = level;
  return <div className="orderific-note"><Tag>{title}</Tag><p>{children}</p></div>;
}

export default function Orderific() {
  return <div className="new-portfolio">
    <PortfolioHeader/>
    <CaseStudyLayout items={[{ href: '#orderific-components', label: 'Components' },{ href: '#orderific-interfaces', label: 'Interfaces' },{ href: '#orderific-direction', label: 'RTL' },{ href: '#orderific-themes', label: 'Themes' },{ href: '#orderific-handoff', label: 'Handoff' }]}>
    <main className="figma-case orderific-case">
      <div className="orderific-intro">
        <h1>A shared system for connected apps</h1>
        <p>I strengthened components, language support, and handoff rules across a restaurant management platform with six connected apps.</p>
      </div>
      <dl className="orderific-details">
        <div><dt>My role</dt><dd>Product Designer</dd></div>
        <div><dt>Owned</dt><dd>Components · RTL · Themes · Handoff</dd></div>
        <div><dt>Team</dt><dd>Designers · PMs · Engineers</dd></div>
      </dl>
      <CaseOutcome project="orderific"/>
      <Showcase src="/showcase/orderific-cover.webp" alt="Orderific BMS dashboard with setup steps, order totals and customer visits"/>
      <div className="orderific-pair orderific-context">
        <Note level="h2" title="Challenge">Components had drifted across products. Missing states and inconsistent rules made reuse and handoff harder, and many apps had no RTL or tablet layouts.</Note>
        <Note level="h2" title="My contribution">I improved reusable components, added the missing responsive layouts, refined the BMS (brand management system) direction and theme support, and documented rules for the team.</Note>
      </div>
      <hr className="portfolio-divider"/>

      <Heading id="orderific-components" title="One component, start to finish">The Standard Input shows how a drifting component became one shared set of properties.</Heading>
      <div className="orderific-steps">
        <Note title="1. Problem">Spacing, corners and shadows differed between copies. When a state was missing, designers detached the input and edited it by hand.</Note>
        <Note title="2. Change">I exposed type, state, content, helper message and colour mode as properties on one input, using shared tokens.</Note>
        <Note title="3. Result">Designers switch a property and keep the link to the library. Designers detached fewer components after this change.</Note>
      </div>
      <figure className="case-supporting-evidence">
        <ExpandableImage src="/orderific/component-playground.png" className="case-evidence-image" alt="Standard Input in the component playground, set to phone type with an error helper, beside its property panel"/>
        <figcaption>One Standard Input, set to phone with an error message. Each option on the right is a property, so a new state no longer needs a detached copy.</figcaption>
      </figure>
      <Showcase src="/showcase/orderific-form.webp" alt="Orderific welcome message form using shared text and time inputs" caption="In use: the title and time fields share the same height, corners and label position."/>
      <Showcase src="/showcase/orderific-components.webp" alt="Orderific component cards: LTR and RTL delivery zones, English and Arabic form controls and QR customisation" caption="The same controls across LTR, RTL and QR customisation."/>
      <hr className="portfolio-divider"/>

      <Heading id="orderific-interfaces" title="Interfaces">The same component rules carry through the dashboard above, review tables, setup forms and pricing.</Heading>
      <InkInterfaceCarousel slides={interfaces} label="Orderific full interfaces"/>
      <hr className="portfolio-divider"/>

      <Heading id="orderific-direction" title="RTL">To meet the deadline, I built the BMS RTL screens first, using detached components. Navigation and reading order adapt, while maps and other fixed content keep their orientation.</Heading>
      <Showcase src="/showcase/orderific-ltr.webp" alt="Orderific delivery zones in English, reading left to right" caption="English, left to right"/>
      <Showcase src="/showcase/orderific-rtl.webp" alt="Orderific delivery zones in Arabic, reading right to left" caption="Arabic, right to left"/>
      <hr className="portfolio-divider"/>

      <Heading id="orderific-themes" title="Themes">Figma variable modes let BMS use the same components in light and dark themes. Token values change while layout and interaction states stay consistent.</Heading>
      <div className="showcase-pair">
        <Showcase src="/corrected/orderific-reports-light.png" alt="Orderific sales report in the light theme" caption="Light"/>
        <Showcase src="/corrected/orderific-reports-dark.png" alt="Orderific sales report in the dark theme" caption="Dark"/>
      </div>
      <hr className="portfolio-divider"/>

      <Heading id="orderific-handoff" title="Handoff">I documented naming and handoff rules, trained QA, and hired and mentored two junior designers to help the team apply the system consistently. I regularly worked with product managers and engineers to clarify what UI fields meant and how they connected to business rules.</Heading>
      <div className="orderific-pair orderific-collaboration">
        <figure className="orderific-document">
          <div className="orderific-design-rules">
            <h3>Design rules</h3>
            <ul>{['File and frame names','Component changes','Icon library','Tokens','Handoff stage','Designing edge cases','Responsive states'].map(rule => <li key={rule}>{rule}</li>)}</ul>
          </div>
          <figcaption>Shared rules for design and handoff.</figcaption>
        </figure>
        <p>The backend team maintained a data model with around 220 tables. I helped resolve mismatches and unclear links between interface fields and business data.</p>
      </div>
      <figure className="case-supporting-evidence">
        <ExpandableImage src="/orderific/governance.png" className="case-evidence-image" alt="Orderific documentation showing global, alias and component token layers with naming examples"/>
        <figcaption>The guide connects shared values to semantic and component tokens, with examples the team can follow.</figcaption>
      </figure>
      <hr className="portfolio-divider"/>

      <Heading title="System deliverables"/>
      <ul className="orderific-deliverables">
        <li>~3–4 responsive layouts <span>per app</span></li>
        <li>LTR and RTL <span>for BMS (brand management system)</span></li>
        <li>Light and dark themes <span>for BMS</span></li>
      </ul>
      <hr className="portfolio-divider"/>
      <Heading title="Team development">One of the two junior designers I mentored was promoted.</Heading>
      <hr className="portfolio-divider"/>
      <CaseReflection project="orderific"/>
      <NextProject name="Zevian" href="/zevian"/>
    </main>
    </CaseStudyLayout>
  </div>;
}
