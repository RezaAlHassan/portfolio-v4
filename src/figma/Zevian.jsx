// Header follows Figma HTGPw4wOrTMg6yLfIgRfnL, node 9:178. The story covers three versions: Score, Investigate, Ask.
import React from 'react';
import './zevian-updates.css';
import CaseOutcome, { CaseReflection } from '../CaseOutcome';
import EvidenceSlider from '../EvidenceSlider';
import { ExpandableImage } from '../LegacyPortfolio';
import { PortfolioHeader, Showcase, NextProject, CaseStudyLayout } from '../PortfolioShared';
const tokensImage = "/figma/9832f.png";

function ZevianLinks() {
  return <nav className="zevian-earlier-links" aria-label="Zevian prototype and case study links">
    <p>Links</p>
    <div>
      <a href="https://zevian-ask.rezahasan1198.workers.dev/#ask" target="_blank" rel="noreferrer">Try Zevian Ask <span aria-hidden="true">↗</span></a>
      <a href="https://zevian.co/" target="_blank" rel="noreferrer">Landing page <span aria-hidden="true">↗</span></a>
      <a href="https://zevian-v3.netlify.app/" target="_blank" rel="noreferrer">Version 2 prototype <span aria-hidden="true">↗</span></a>
      <a href="https://demo.zevian.co/dashboard" target="_blank" rel="noreferrer">Version 1 prototype <span aria-hidden="true">↗</span></a>
    </div>
  </nav>;
}

function EarlierDecisions() {
  return <section className="zevian-decisions" aria-labelledby="earlier-decisions-title">
    <header>
      <p className="zevian-stage-label">Version 1</p>
      <h2 id="earlier-decisions-title" tabIndex={-1}>Score</h2>
      <p>AI scored weekly reports against KPIs the manager set. One manager said they did not trust AI scores. Another said finding the cause was the bigger challenge.</p>
    </header>
    <EvidenceSlider label="Earlier Zevian prototype" slideLabels={['KPI setup', 'Report', 'Dashboard', 'Ask AI']}>
      <figure>
        <ExpandableImage src="/showcase/zevian-kpi.webp" alt="Earlier Zevian KPI setup: one long form on the left, followed by a two-step flow with presets and an AI builder" />
        <figcaption>
          <strong>Ask for one decision at a time</strong>
          <span>Managers had to define a goal and its scoring rules in one form. I split setup into two steps and added presets, so they could start with the goal instead of a blank form.</span>
          <small>The trade-off: one more step, with less to decide on each screen.</small>
        </figcaption>
      </figure>
      <figure>
        <ExpandableImage src="/zevian/archived/report-detail.png" alt="Earlier Zevian report detail with an employee score, numeric criteria, report evidence and coaching notes" />
        <figcaption>
          <strong>Review the evidence behind a score</strong>
          <span>The report brought targets, written evidence and coaching notes together, so the manager could review what the score was based on.</span>
          <small>This screen belongs to the earlier evaluation product.</small>
        </figcaption>
      </figure>
      <figure>
        <ExpandableImage src="/zevian/archived/manager-dashboard.png" alt="Earlier Zevian dashboard with one main team score, a reporting status bar and detailed employee numbers below" />
        <figcaption>
          <strong>Give the dashboard a clear starting point</strong>
          <span>The earlier layout repeated status and metrics across several cards. I gave the team score the most weight and brought reporting status into one bar. Detail moved below the summary or a click away.</span>
          <small>The hierarchy improved. Managers still could not see why performance changed, which became the focus of version 2.</small>
        </figcaption>
      </figure>
      <figure>
        <ExpandableImage src="/zevian/archived/ask-ai.png" alt="Earlier Zevian Ask AI screen showing selected people and dates, an answer and linked source reports" />
        <figcaption>
          <strong>Keep AI answers connected to their sources</strong>
          <span>A call center manager was pasting team numbers into a general AI chat and getting confident answers that were sometimes wrong. I limited answers to the reports, people and dates the manager selected, and linked each answer to its reports.</span>
          <small>This tab became the starting point for version 3.</small>
        </figcaption>
      </figure>
    </EvidenceSlider>
    <details className="zevian-ai-method">
      <summary>How the AI answers worked</summary>
      <div className="zevian-ai-method-body">
        <p>In the earlier scoring product, I designed the retrieval-augmented generation (RAG) assistant around a selected set of reports, people and dates. Answers linked to source reports, and the assistant was set up to decline questions outside the retrieved evidence.</p>
        <h4>Choose where AI judgment belongs</h4>
        <p>Numeric criteria used targets and deterministic checks. Judgment criteria used weighted rules and report quotes to support the score. This kept numeric checks separate from AI interpretation.</p>
        <h4>Keep a human review path</h4>
        <p>Managers could override a score with a reason while preserving the original score. Employees could see the criteria and score a draft before submitting it.</p>
      </div>
    </details>
  </section>;
}

const versions = [
  { name: '1. Score', href: '#earlier-decisions-title', image: '/zevian/archived/report-detail.png', alt: 'Version 1 report with a score and the evidence behind it', text: 'AI scored weekly reports. A manager did not trust the scores.' },
  { name: '2. Investigate', href: '#zevian-investigate', image: '/showcase/zevian-final.webp', alt: 'Version 2 finding with the change, evidence and possible reason', text: 'It showed what changed and why. Two leads wanted it inside their existing tools.' },
  { name: '3. Ask', href: '#zevian-ask', image: '/showcase/zevian-ask-answer.webp', alt: 'Version 3 answer with its source record open', text: 'It answers questions from tools the team already uses and links to the source.' },
];

const cuts = [
  ['Removed AI scoring', 'A manager did not trust the scores.', 'There is no single number to compare people.'],
  ['Led with questions and a Monday digest', 'Managers wanted it to fit their existing tools, without another dashboard.', 'There is less to browse.'],
  ['Read from existing tools', 'Managers would not adopt a tool that needs manual input.', 'Answers depend on what those tools record.'],
  ['Stop when evidence is missing', 'A wrong answer about a person can cause harm.', 'More questions go unanswered.'],
];

const sections = [
  { href: '#zevian-versions', label: 'Versions' },
  { href: '#zevian-research', label: 'Research' },
  { href: '#earlier-decisions-title', label: '1. Score' },
  { href: '#zevian-investigate', label: '2. Investigate' },
  { href: '#zevian-ask', label: '3. Ask' },
  { href: '#zevian-cuts', label: 'Priorities' },
  { href: '#zevian-foundations', label: 'Foundations' },
];

export default function Zevian() {
  return <div className="new-portfolio"><PortfolioHeader/><CaseStudyLayout items={sections}><main className="figma-case"><div className="fd-1">
    <div className="fd-2">
      <h1 className="fd-3">Helping managers understand their team without another dashboard</h1>
      <p className="fd-4 case-lead">I started with AI scores. Managers wanted causes, inside the tools they already use. Zevian Ask, the third version, answers their questions and links each answer to its source.</p>
    </div>
    <div data-flow="row" className="fd-5">
      <div className="fd-6"><p className="fd-7">My role</p><p className="fd-8">Product Designer</p></div>
      <div className="fd-9"><p className="fd-10">Ownership</p><p className="fd-11">Discovery, design, prototypes</p></div>
      <div className="fd-12"><p className="fd-13">Project</p><p className="fd-14">Independent project · 2026</p></div>
      <ZevianLinks/>
    </div>
    <Showcase src="/showcase/zevian-ask-answer.webp" alt="Zevian Ask: the answer to a question about a wrong refund period, with the source call record open below it" caption="Zevian Ask: the answer comes first, and the call record behind it opens below. All names and numbers are sample data."/>
    <CaseOutcome project="zevian"/>
    <hr className="portfolio-divider"/>
    <section className="zevian-versions" aria-labelledby="zevian-versions">
      <div className="orderific-section-heading">
        <h2 id="zevian-versions" tabIndex={-1}>Three versions</h2>
        <p>Each version removed something managers did not trust or need.</p>
      </div>
      <ol>{versions.map(({ name, href, image, alt, text }) => <li key={name}>
        <ExpandableImage src={image} alt={alt} className="showcase-expand"/>
        <h3 className="case-subheading"><a href={href}>{name}</a></h3>
        <p className="case-copy">{text}</p>
      </li>)}</ol>
    </section>
    <hr className="portfolio-divider"/>
    <div className="orderific-section-heading">
      <h2 id="zevian-research" tabIndex={-1}>What managers told me</h2>
      <p>I spoke with 10+ SDR leads, sales managers and founders. Four patterns came back, and each one changed the design.</p>
    </div>
    <Showcase src="/showcase/zevian-interviews.webp" alt="Interview synthesis board with four themes: self reports are not trusted, a score hides the numbers, compare reps to themselves, find the cause" caption="I used Fireflies, Google Drive and ChatGPT to group the interviews, then checked the themes against the transcripts."/>
    <hr className="portfolio-divider"/>
    <EarlierDecisions/>
    <hr className="portfolio-divider"/>
    <section className="zevian-decisions zevian-light-slides" aria-labelledby="zevian-investigate">
      <header>
        <p className="zevian-stage-label">Version 2</p>
        <h2 id="zevian-investigate" tabIndex={-1}>Investigate</h2>
        <p>I replaced the score with a finding: what changed, the evidence, what is still unknown, and the manager’s decision. I redesigned it over four rounds.</p>
      </header>
      <EvidenceSlider label="Four rounds of the Zevian finding" slideLabels={['Round 1', 'Round 2', 'Round 3', 'Final']}>
        <figure>
          <ExpandableImage src="/corrected/zevian-overview.png" alt="Round 1: a finding with its signals and a decision in one drawer"/>
          <figcaption><strong>Put the review in one place</strong><span>The change, its signals and the decision sit in one drawer.</span></figcaption>
        </figure>
        <figure>
          <ExpandableImage src="/showcase/zevian-round-2.webp" alt="Round 2: the finding before and after employee and manager context is added"/>
          <figcaption><strong>Add what the data cannot show</strong><span>Employee and manager context sit beside the evidence. The summary updates when context arrives.</span></figcaption>
        </figure>
        <figure>
          <ExpandableImage src="/showcase/zevian-round-3.webp" alt="Round 3: a finding with cause, comparison, decision and source records"/>
          <figcaption><strong>Say when a cause is unconfirmed</strong><span>Cause, comparison and source records are separate, so a possible reason is not mistaken for a fact.</span></figcaption>
        </figure>
        <figure>
          <ExpandableImage src="/showcase/zevian-final.webp" alt="Final finding: replies held at 200 while meetings fell from 40 to 24"/>
          <figcaption><strong>Show where the change happened</strong><span>The finding shows where conversion broke before it suggests what to check.</span></figcaption>
        </figure>
      </EvidenceSlider>
      <Showcase src="/showcase/zevian-setup-flow.webp" alt="Setup flow cut from four manual steps to findings that arrive on their own" caption="Managers would not adopt a tool that needs manual input, so I removed two setup steps from the flow."/>
      <p>Two leads asked for it inside their existing tools. One said business context is needed to explain a change. I stopped building this version because many causes sat outside its data.</p>
    </section>
    <hr className="portfolio-divider"/>
    <section className="zevian-decisions zevian-light-slides" aria-labelledby="zevian-ask">
      <header>
        <p className="zevian-stage-label">Version 3</p>
        <h2 id="zevian-ask" tabIndex={-1}>Ask</h2>
        <p>Managers ask a question in plain language. Ask reads calls, emails and meetings, then shows the record behind each answer.</p>
      </header>
      <EvidenceSlider label="Zevian Ask screens" slideLabels={['Tools', 'No evidence', 'Monday digest']}>
        <figure>
          <ExpandableImage src="/showcase/zevian-ask-tools.webp" alt="Zevian Ask connected tools: HubSpot, Gmail and Google Calendar, each with a switch"/>
          <figcaption><strong>Use the tools they already have</strong><span>Ask reads HubSpot, Gmail and Google Calendar. A manager can turn any tool off, and reps can see everything saved about them.</span><small>The connections in this demo are samples.</small></figcaption>
        </figure>
        <figure>
          <ExpandableImage src="/showcase/zevian-ask-declined.webp" alt="Zevian Ask stops before answering a question about salary because the connected tools hold nothing on it"/>
          <figcaption><strong>Stop when there is no evidence</strong><span>Ask shows where it looked, says it found nothing and suggests questions it can answer.</span></figcaption>
        </figure>
        <figure>
          <ExpandableImage src="/showcase/zevian-ask-digest.webp" alt="Zevian Ask Monday digest with calls closed, close rate, missed call backs and changes for two people"/>
          <figcaption><strong>Send the weekly changes</strong><span>A Monday email shows what changed, who needs attention and what is stuck, with links to the records.</span></figcaption>
        </figure>
      </EvidenceSlider>
      <p>Three managers used Ask and all three liked it. One spends 1 to 2 hours a week reviewing the work of a 4 person team, and said it is really helpful even at that size.</p>
      <Showcase src="/showcase/zevian-landing.webp" alt="Zevian landing page for founders with a question box for a sample company and a Get early access button" caption="The landing page speaks to founders and sales teams separately. Visitors can question a sample company before they request early access. The form asks which tools they use, so the most requested connections get built first."/>
    </section>
    <hr className="portfolio-divider"/>
    <section className="zevian-cuts" aria-labelledby="zevian-cuts">
      <div className="orderific-section-heading">
        <h2 id="zevian-cuts" tabIndex={-1}>What I prioritised</h2>
        <p>Four choices took the product from a scoring dashboard to Ask.</p>
      </div>
      <ul>{cuts.map(([decision, reason, tradeOff]) => <li key={decision}>
        <h3 className="case-subheading">{decision}</h3>
        <p className="case-copy">{reason}</p>
        <p className="case-copy"><span>Trade-off:</span> {tradeOff}</p>
      </li>)}</ul>
    </section>
    <hr className="portfolio-divider"/>
    <div className="orderific-section-heading">
      <h2 id="zevian-foundations" tabIndex={-1}>Design foundations</h2>
      <p>For version 2, I defined tokens and interaction states in Figma before building the prototype.</p>
    </div>
    <div data-flow="row" className="fd-120 zevian-foundations-row">
      <div className="fd-121 zevian-foundations-evidence">
        <ExpandableImage src={tokensImage} className="zevian-foundations-image" alt="Zevian primitive and semantic tokens"/>
        <p className="fd-124 case-caption">Primitive and semantic tokens</p>
      </div>
      <div className="fd-125">
        <p className="fd-127 case-copy">Tools: Figma tokens with ChatGPT; Claude Code and Codex for the version 1 build.</p>
        <p className="fd-128 case-copy">Notion informed the drawer pattern and Attio informed the visual language. I explored a Gmail-style list to make findings easier to scan.</p>
      </div>
    </div>
    <hr className="portfolio-divider"/>
    <div className="fd-129"><h2 className="fd-130">Reflection</h2></div>
    <CaseReflection project="zevian"/>
    <hr className="portfolio-divider"/>
    <NextProject name="Purno" href="/purno"/>
  </div></main></CaseStudyLayout></div>;
}
