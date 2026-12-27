// Summary, shipped products and a stage picker first; shared evidence after. Stage content lives in ZevianStages.jsx.
import React from 'react';
import './zevian-updates.css';
import { CaseReflection } from '../CaseOutcome';
import ZevianStages from './ZevianStages';
import { FeatureLines, ProcessMap } from './ZevianMaps';
import { ExpandableImage } from '../LegacyPortfolio';
import { PortfolioHeader, Showcase, NextProject, CaseStudyLayout } from '../PortfolioShared';

const shipped = [
  { name: 'Zevian Ask', text: 'Answers questions about a team, with sources.', href: 'https://zevian-ask.rezahasan1198.workers.dev/#ask', image: '/showcase/zevian-ask-editor-crop.webp', alt: 'Zevian Ask editor with a question box and four suggested questions about a team' },
  { name: 'zevian.co', text: 'Landing page with early access.', href: 'https://zevian.co/', image: '/showcase/zevian-landing.webp', alt: 'Zevian landing page with a question box for a sample company' },
  { name: 'Investigate', text: 'Shows where results dropped.', href: 'https://zevian-v3.netlify.app/', image: '/showcase/zevian-investigate.webp', alt: 'Zevian finding that shows where meetings dropped' },
  { name: 'Score', text: 'Scores weekly reports.', href: 'https://demo.zevian.co/dashboard', image: '/showcase/zevian-dashboard-after.webp', alt: 'Zevian Score dashboard with one main team score' },
];

const system = [
  ['Tokens', '39 base colours feed 66 named roles, such as confidence and evidence.'],
  ['Components', 'Buttons cover four states. Badges use five tones.'],
  ['Three day sprint', 'Structure, then components and tokens, then edge cases.'],
];

const sections = [
  { href: '#shipped', label: 'Live products' },
  { href: '#process', label: 'Process' },
  { href: '#stages', label: 'Product stages' },
  { href: '#priorities', label: 'Priorities' },
  { href: '#message', label: 'Positioning' },
  { href: '#system', label: 'Design system' },
  { href: '#reflection', label: 'Reflection' },
];

function Heading({ id, title, children }) {
  return <div className="zevian-heading"><h2 id={id} tabIndex={-1}>{title}</h2>{children && <p>{children}</p>}</div>;
}

export default function Zevian() {
  return <div className="new-portfolio"><PortfolioHeader/><CaseStudyLayout items={sections}><main className="figma-case zevian-case">
    <header className="zevian-intro">
      <h1>Helping managers understand their team without another dashboard</h1>
      <p>Zevian Ask answers managers’ questions and links to the source. Three managers used it and all three liked it.</p>
      <dl>
        <div><dt>Role</dt><dd>Product Designer</dd></div>
        <div><dt>Time</dt><dd>8 months, across 2026</dd></div>
        <div><dt>Scope</dt><dd>Research, design, AI workflow, prototypes</dd></div>
        <div><dt>Project</dt><dd>Independent project</dd></div>
      </dl>
    </header>
    <section className="zevian-shipped" aria-labelledby="shipped">
      <h2 id="shipped" tabIndex={-1}>Live products you can open</h2>
      <ul>{shipped.map(({ name, text, href, image, alt }) => <li key={name}>
        <a href={href} target="_blank" rel="noreferrer">
          <img src={image} alt={alt}/>
          <span className="zevian-shipped-copy">
            <strong>{name}</strong>
            <span>{text}</span>
            <span className="zevian-open">Open <span aria-hidden="true">↗</span></span>
          </span>
        </a>
      </li>)}</ul>
      <p className="zevian-note">All demos use sample data. Zevian has no paying customers.</p>
    </section>
    <section aria-labelledby="process">
      <Heading id="process" title="From assumptions to Ask">I used iterative concept testing: two prototypes, five interviews, one combined product.</Heading>
      <ProcessMap/>
    </section>
    <ZevianStages/>
    <section aria-labelledby="priorities">
      <Heading id="priorities" title="What I prioritised">Each line is a feature. A cross marks where I cut it.</Heading>
      <FeatureLines/>
    </section>
    <section aria-labelledby="message">
      <Heading id="message" title="Finding the right message">I tested six value propositions through outreach. Replies rose from 0.3% to 6% across 400 messages.</Heading>
      <Showcase src="/showcase/zevian-ask-editor-full.webp" alt="Zevian Ask editor asking what you want to know about your team, above a question box and four suggested questions" caption="The editor leads with the manager’s question."/>
    </section>
    <section aria-labelledby="system">
      <Heading id="system" title="Design system">A small Figma system keeps every finding consistent.</Heading>
      <div className="zevian-system-images">
        <ExpandableImage src="/showcase/zevian-tokens.webp" className="showcase-expand" alt="Zevian primitive colour tokens above the semantic background, text and border tokens that use them"/>
        <ExpandableImage src="/showcase/zevian-components.webp" className="showcase-expand" alt="Zevian buttons in four states and several sizes, badges in five tones and text links in their states"/>
      </div>
      <dl className="zevian-system">{system.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    </section>
    <section aria-labelledby="reflection">
      <Heading id="reflection" title="Reflection"/>
      <CaseReflection project="zevian"/>
    </section>
    <NextProject name="Orderific" href="/orderific"/>
  </main></CaseStudyLayout></div>;
}
