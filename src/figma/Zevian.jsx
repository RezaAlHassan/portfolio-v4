// Summary, shipped products and a stage picker first; shared evidence after. Stage content lives in ZevianStages.jsx.
import React from 'react';
import './zevian-updates.css';
import { CaseReflection } from '../CaseOutcome';
import ZevianStages from './ZevianStages';
import { ExpandableImage } from '../LegacyPortfolio';
import { PortfolioHeader, Showcase, NextProject, CaseStudyLayout } from '../PortfolioShared';

const shipped = [
  { name: 'Zevian Ask', text: 'Answers questions about a team, with sources.', href: 'https://zevian-ask.rezahasan1198.workers.dev/#ask', image: '/showcase/zevian-ask-editor-crop.webp', alt: 'Zevian Ask editor with a question box and four suggested questions about a team' },
  { name: 'zevian.co', text: 'Landing page with early access.', href: 'https://zevian.co/', image: '/showcase/zevian-landing.webp', alt: 'Zevian landing page with a question box for a sample company' },
  { name: 'Investigate', text: 'Shows where results dropped.', href: 'https://zevian-v3.netlify.app/', image: '/showcase/zevian-investigate.webp', alt: 'Zevian finding that shows where meetings dropped' },
  { name: 'Score', text: 'Scores weekly reports.', href: 'https://demo.zevian.co/dashboard', image: '/showcase/zevian-dashboard-after.webp', alt: 'Zevian Score dashboard with one main team score' },
];

const priorities = [
  ['Built', [
    ['Answers with linked sources', 'Managers need to check an answer before they act on it.'],
    ['Monday digest', 'Managers wanted updates without another dashboard.'],
  ]],
  ['Cut', [
    ['AI scores for people', 'They hid the raw numbers a manager wanted to compare.'],
    ['Manual data setup', 'A head of sales wanted data to arrive on its own.'],
    ['The Investigate prototype', 'A sales lead already had the numbers and wanted the cause.'],
  ]],
  ['Later', [
    ['Live tool connections', 'Ask uses sample connections today.'],
    ['Accuracy on real records', 'Ask has only run on sample data so far.'],
  ]],
];

const system = [
  ['Tokens', '39 base colours feed 66 named roles in nine groups. Finding, confidence, evidence and context have their own roles, so each state looks the same on every screen.'],
  ['Components', 'Buttons cover default, hover, focus and disabled states. Badges use five tones, one for each level of urgency or status.'],
  ['Three day sprint', 'Day 1 set the structure. Day 2 set the list, drawer, states and tokens. Day 3 covered edge cases such as late context and unresolved matches.'],
];

const sections = [
  { href: '#shipped', label: 'Live products' },
  { href: '#stages', label: 'Product stages' },
  { href: '#research', label: 'Research' },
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
      <p>I took Zevian through three versions. The latest one, Zevian Ask, answers managers’ questions and links each answer to its source. Three managers used it and all three liked it.</p>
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
    <ZevianStages/>
    <section aria-labelledby="research">
      <Heading id="research" title="What managers told me">I ran five interviews in two rounds. Four patterns came back.</Heading>
      <dl className="zevian-system zevian-rounds">
        <div><dt>Version 1, three interviews</dt><dd>Head of sales, outbound agency owner and startup founder. They tested my scoring assumption.</dd></div>
        <div><dt>Version 2, two interviews</dt><dd>Growth partnerships manager and sales team lead. They shaped how a finding explains a change.</dd></div>
      </dl>
      <Showcase src="/showcase/zevian-interviews.webp" alt="Interview synthesis board with four themes: self reports are not trusted, a score hides the numbers, compare reps to themselves, find the cause" caption="I used Fireflies, Google Drive and ChatGPT to group the interviews, then checked the themes against the transcripts."/>
    </section>
    <section className="zevian-priorities" aria-labelledby="priorities">
      <Heading id="priorities" title="What I prioritised">Interviews and feedback decided what stayed, what went and what waits.</Heading>
      <table>
        <thead><tr><th scope="col">Call</th><th scope="col">What</th><th scope="col">Why</th></tr></thead>
        {priorities.map(([call, rows]) => <tbody key={call}>{rows.map(([what, why], index) => <tr key={what}>
          {index === 0 && <th scope="rowgroup" rowSpan={rows.length}>{call}</th>}<td>{what}</td><td>{why}</td>
        </tr>)}</tbody>)}
      </table>
    </section>
    <section aria-labelledby="message">
      <Heading id="message" title="Finding the right message">I revised the value proposition six times and tested it through outreach. The reply rate rose from 0.3% to 6% across 400 messages in three months.</Heading>
      <Showcase src="/showcase/zevian-ask-editor-full.webp" alt="Zevian Ask editor asking what you want to know about your team, above a question box and four suggested questions" caption="The editor now leads with the manager’s question and promises a source for every answer."/>
    </section>
    <section aria-labelledby="system">
      <Heading id="system" title="Design system">I built a small system in Figma for version 2, so every finding uses the same parts.</Heading>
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
    <NextProject name="Purno" href="/purno"/>
  </main></CaseStudyLayout></div>;
}
