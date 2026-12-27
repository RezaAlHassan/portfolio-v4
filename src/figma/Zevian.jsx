// Summary, shipped products and a stage picker first; shared evidence after. Stage content lives in ZevianStages.jsx.
import React from 'react';
import './zevian-updates.css';
import CaseOutcome, { CaseReflection } from '../CaseOutcome';
import ZevianStages from './ZevianStages';
import { ExpandableImage } from '../LegacyPortfolio';
import { PortfolioHeader, Showcase, NextProject, CaseStudyLayout } from '../PortfolioShared';
const tokensImage = "/figma/9832f.png";

const shipped = [
  { name: 'Zevian Ask', status: 'Live demo', text: 'Ask about a sample team and open the record behind each answer.', cta: 'Open Zevian Ask', href: 'https://zevian-ask.rezahasan1198.workers.dev/#ask', image: '/showcase/zevian-ask-editor.webp', alt: 'Zevian Ask home screen with a question box and four suggested questions about a team' },
  { name: 'zevian.co', status: 'Live website', text: 'Landing page for founders and sales teams, with an early access form.', cta: 'Open zevian.co', href: 'https://zevian.co/', image: '/showcase/zevian-landing.webp', alt: 'Zevian landing page with a question box for a sample company' },
  { name: 'Zevian Investigate', status: 'Online prototype', text: 'Review a drop in results, its evidence and the next step.', cta: 'Open version 2', href: 'https://zevian-v3.netlify.app/', image: '/showcase/zevian-investigate.webp', alt: 'Zevian finding that shows where meetings dropped' },
  { name: 'Zevian Score', status: 'Online demo', text: 'Weekly reports, scores and a manager dashboard.', cta: 'Open version 1', href: 'https://demo.zevian.co/dashboard', image: '/showcase/zevian-dashboard-after.webp', alt: 'Zevian Score dashboard with one main team score' },
];

const cuts = [
  ['Removed AI scoring', 'A manager did not trust the scores.', 'There is no single number to compare people.'],
  ['Led with questions and a Monday digest', 'Managers wanted it to fit their existing tools, without another dashboard.', 'There is less to browse.'],
  ['Read from existing tools', 'Managers would not adopt a tool that needs manual input.', 'Answers depend on what those tools record.'],
  ['Stop when evidence is missing', 'A wrong answer about a person can cause harm.', 'More questions go unanswered.'],
];

const sections = [
  { href: '#shipped', label: 'Live products' },
  { href: '#outcome', label: 'Outcome' },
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
      <ul>{shipped.map(({ name, status, text, cta, href, image, alt }) => <li key={name}>
        <a href={href} target="_blank" rel="noreferrer">
          <img src={image} alt={alt}/>
          <span className="zevian-shipped-copy">
            <span className="zevian-status">{status}</span>
            <strong>{name}</strong>
            <span>{text}</span>
            <span className="zevian-button">{cta} <span aria-hidden="true">↗</span></span>
          </span>
        </a>
      </li>)}</ul>
      <p className="zevian-note">All demos use sample data.</p>
    </section>
    <div className="zevian-outcome" id="outcome"><CaseOutcome project="zevian"/></div>
    <ZevianStages/>
    <section aria-labelledby="research">
      <Heading id="research" title="What managers told me">I spoke with 10+ SDR leads, sales managers and founders. Four patterns came back, and each one changed the design.</Heading>
      <Showcase src="/showcase/zevian-interviews.webp" alt="Interview synthesis board with four themes: self reports are not trusted, a score hides the numbers, compare reps to themselves, find the cause" caption="I used Fireflies, Google Drive and ChatGPT to group the interviews, then checked the themes against the transcripts."/>
    </section>
    <section className="zevian-cuts" aria-labelledby="priorities">
      <Heading id="priorities" title="What I prioritised">Four choices took the product from a scoring dashboard to Ask.</Heading>
      <ol>{cuts.map(([decision, reason, tradeOff]) => <li key={decision}>
        <h3>{decision}</h3>
        <p>{reason}</p>
        <p><span>Trade-off</span>{tradeOff}</p>
      </li>)}</ol>
    </section>
    <section aria-labelledby="message">
      <Heading id="message" title="Finding the right message">I revised the value proposition six times and tested it through outreach. The reply rate rose from 0.3% to 6% across 400 messages in three months.</Heading>
      <Showcase src="/showcase/zevian-landing.webp" alt="Zevian landing page for founders with a question box for a sample company and a Get early access button" caption="The landing page speaks to founders and sales teams separately. Visitors can question a sample company before they request early access. The form asks which tools they use, so the most requested connections get built first."/>
    </section>
    <section aria-labelledby="system">
      <Heading id="system" title="Design system">For version 2, I ran a three day sprint and defined the system in Figma before building the prototype.</Heading>
      <div className="zevian-system">
        <ExpandableImage src={tokensImage} className="showcase-expand" alt="Zevian primitive and semantic colour tokens"/>
        <ol>
          <li><h3>Day 1: structure</h3><p>Add data, review matches, review findings and save decisions.</p></li>
          <li><h3>Day 2: system</h3><p>List, drawer, context states, confidence, priority and semantic tokens. Primitive colours feed the semantic roles.</p></li>
          <li><h3>Day 3: edge cases</h3><p>Unresolved matches, late context, mixed sources and decisions made with partial context.</p></li>
          <li><h3>References</h3><p>Notion for the drawer. Attio for scanning rows.</p></li>
        </ol>
      </div>
    </section>
    <section aria-labelledby="reflection">
      <Heading id="reflection" title="Reflection"/>
      <CaseReflection project="zevian"/>
    </section>
    <NextProject name="Purno" href="/purno"/>
  </main></CaseStudyLayout></div>;
}
