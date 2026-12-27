import React, { useEffect, useRef, useState } from 'react';
import EvidenceSlider from '../EvidenceSlider';
import { ExpandableImage } from '../LegacyPortfolio';
import { Showcase } from '../PortfolioShared';

// One solved problem. The same three labels repeat so a reviewer can skim every stage the same way.
function Problem({ skill, title, problem, decision, tradeOff, image, alt, pair, wide = false, children }) {
  return <article className={`zevian-problem${wide || pair || children ? ' zevian-problem-wide' : ''}`}>
    <header><p className="zevian-skill">{skill}</p><h4>{title}</h4></header>
    {children}
    {image && <ExpandableImage src={image} alt={alt} className="showcase-expand"/>}
    {pair && <div className="showcase-pair">{pair.map(([label, src, text]) => <figure key={label}>
      <ExpandableImage src={src} alt={text} className="showcase-expand"/><figcaption>{label}</figcaption>
    </figure>)}</div>}
    <dl>
      <div><dt>Problem</dt><dd>{problem}</dd></div>
      <div><dt>Decision</dt><dd>{decision}</dd></div>
      {tradeOff && <div><dt>Trade-off</dt><dd>{tradeOff}</dd></div>}
    </dl>
  </article>;
}

function ScoreStage() {
  return <>
    <div className="zevian-problems">
      <Problem wide skill="Interaction design" title="Ask for one decision at a time"
        image="/showcase/zevian-kpi-flow.webp" alt="KPI setup before and after: one long form, then a two-step flow with presets and an AI builder"
        problem="Managers defined a goal and its scoring rules in one long form. Their percentages also had to add up to 100."
        decision="I split setup into two steps. Importance levels replaced percentages, and presets replaced the blank form."
        tradeOff="Managers lost exact control of the weights."/>
      <Problem skill="AI behaviour" title="Check numbers without AI"
        image="/showcase/zevian-numbers.webp" alt="Report with number criteria compared to targets above judgment criteria with quotes"
        problem="A manager wanted the numbers the team already reported beside the scores."
        decision="Numbers are checked against a target by fixed rules. AI only reviews written work."
        tradeOff="There are two types of criteria to learn, and targets to keep up to date."/>
      <Problem skill="AI safety" title="Ask for proof behind every claim"
        image="/showcase/zevian-proof.webp" alt="One scored criterion with a quote from the report as evidence and a coaching note below"
        problem="An AI that rewards polished writing teaches people to polish reports."
        decision="Each judgment score points to a quote. Vague claims score less, and repeated reports are flagged."
        tradeOff="A short report about good work scores lower until the person adds detail."/>
      <Problem wide skill="Visual hierarchy" title="Give the dashboard one starting point"
        pair={[['Before', '/showcase/zevian-dashboard-before.webp', 'Earlier dashboard with four equal metric cards and a flag on every row'], ['After', '/showcase/zevian-dashboard-after.webp', 'Later dashboard with one main team score, one reporting bar and a team summary']]}
        problem="Four similar cards and a flag on every row gave no clue what to check first."
        decision="One team score leads the page. All report statuses sit in one bar."
        tradeOff="Detail moved one click away."/>
      <Problem skill="Information architecture" title="Merge three AI fields into one"
        image="/showcase/zevian-memory.webp" alt="Project Memory: one text box holding everything the AI reads, with an update button"
        problem="Instructions, project description and knowledge base were separate. Managers asked which one changed the score."
        decision="One text box holds everything the AI reads. It changes only when the manager updates it."
        tradeOff="The AI gets less structure."/>
      <Problem skill="Human control" title="Let managers overrule the AI"
        image="/showcase/zevian-override.webp" alt="Score override window with a new score and a required reason"
        problem="A manager who cannot change a score will not trust it for decisions about people."
        decision="Managers can change any score. A reason is required and both scores stay on record."
        tradeOff="Each change takes extra effort."/>
      <Problem wide skill="Status design" title="Keep badges for exceptions"
        pair={[['Before', '/showcase/zevian-badges-before.webp', 'People list where every row has the same two green badges'], ['After', '/showcase/zevian-badges-after.webp', 'People list where only two people who need attention have a badge']]}
        problem="Every row had the same two green badges, so the person who needed attention did not stand out."
        decision="Badges appear only for exceptions. A filled badge is a status and an outlined badge is a trend."
        tradeOff="Managers have to trust that no badge means no problem."/>
      <Problem wide skill="Employee trust" title="Show people how they are scored"
        image="/showcase/zevian-submit.webp" alt="Report form with the criteria and weights listed above the writing area"
        problem="People resist a score when they cannot see how it works."
        decision="Employees see the criteria and weights before they write. They can score a draft and revise it before they submit."
        tradeOff="People write to the criteria, so the proof rules have to hold."/>
    </div>
    <details className="zevian-ai-method">
      <summary>Data model and the first Ask AI</summary>
      <div className="zevian-ai-method-body">
        <h4>Data model</h4>
        <p>Every employee, project, KPI and report belongs to one organisation. Three access levels decide who sees which data. Each criterion is scored and saved separately, so one skill can be tracked over time.</p>
        <h4>Ask AI</h4>
        <p>A call center manager was pasting team numbers into a general AI chat and getting confident answers that were sometimes wrong. I designed an assistant that reads only the reports, people and dates the manager selects, and links each answer to its reports. This tab became the starting point for version 3.</p>
      </div>
    </details>
  </>;
}

function InvestigateStage() {
  return <div className="zevian-problems">
    <Problem skill="Evidence design" title="Separate the change from its cause"
      problem="Managers could see that results dropped. They could not see where, or how sure the system was about the reason."
      decision="Each finding shows the change, the evidence, what is still unknown and the manager’s decision. I redesigned it over four rounds.">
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
    </Problem>
    <Problem wide skill="Flow design" title="Cut the setup work"
      image="/showcase/zevian-setup-flow.webp" alt="Setup flow cut from four manual steps to findings that arrive on their own"
      problem="Managers would not adopt a tool that needs manual input."
      decision="I removed two setup steps, so findings arrive on their own."/>
    <Problem wide skill="Edge cases" title="Ask only about unclear matches"
      image="/showcase/zevian-match.webp" alt="Zevian asks which person J Rahman should be linked to, with two possible matches and a skip option"
      problem="Two people in the data can share a name, and a wrong match puts results on the wrong person."
      decision="In the uploaded data flow, clear matches are handled automatically. The manager confirms the uncertain ones, or skips them for now."/>
  </div>;
}

const answerSteps = [
  ['Limit the search', 'Only the chosen people, dates and tools are read.'],
  ['Count in code', 'Call totals and rates are calculated, never guessed by the AI.'],
  ['Check coverage', 'If the records do not cover the question, Ask stops here.'],
  ['Find the records', 'Keyword and meaning search run together. Weak matches are cut.'],
  ['Answer with sources', 'An answer with a missing or invented source is thrown away.'],
];

function AskStage() {
  return <div className="zevian-problems">
    <Problem skill="AI workflow" title="Make every answer traceable"
      problem="A wrong answer about a person can lead to a wrong decision about them."
      decision="I set five steps between the question and the answer. The page shows them, and the source record opens below."
      tradeOff="More questions go unanswered.">
      <ExpandableImage src="/showcase/zevian-ask-answer.webp" alt="Zevian Ask answering a question about a wrong refund period, with the source call record open below" className="showcase-expand zevian-answer"/>
      <ol className="zevian-steps">{answerSteps.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}</ol>
    </Problem>
    <Problem skill="Failure states" title="Stop when there is no evidence"
      image="/showcase/zevian-ask-declined.webp" alt="Zevian Ask declines a salary question because the connected tools hold nothing on it"
      problem="A general AI chat answers even when it has nothing to go on."
      decision="Ask shows where it looked, says it found nothing and suggests questions it can answer."/>
    <Problem skill="Integration design" title="Use the tools teams already have"
      image="/showcase/zevian-ask-tools.webp" alt="Connected tools: HubSpot, Gmail and Google Calendar, each with a switch"
      problem="Managers did not want another place to enter data."
      decision="Ask is designed around HubSpot, Gmail and Google Calendar. A manager can turn any tool off. The demo uses sample connections."
      tradeOff="Answers depend on what those tools record."/>
    <Problem skill="Notification design" title="Send the week’s changes on Monday"
      image="/showcase/zevian-ask-digest.webp" alt="Monday digest with calls closed, close rate, missed call backs and changes for two people"
      problem="Managers wanted updates without another dashboard to check."
      decision="A Monday email design shows what changed, who needs attention and what is stuck, with links to the records."
      tradeOff="There is less to browse."/>
    <Problem skill="Responsible AI" title="Describe strengths without a score"
      image="/showcase/zevian-ask-profile.webp" alt="Profile of a sample agent with strengths, each linked to the records behind it"
      problem="Version 1 reduced a person to a number, and one manager did not trust it."
      decision="A profile lists up to three strengths. Each needs at least two records, and records that disagree can remove it."/>
  </div>;
}

// How each version was made. The approach differs, so each stage names its own process and tools.
function Build({ approach, steps, tools, note }) {
  return <section className="zevian-build" aria-label="Process and tools">
    <div>
      <h4>Process</h4>
      <p className="zevian-build-approach">{approach}</p>
      <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
    </div>
    <div>
      <h4>Tools</h4>
      <dl>{tools.map(([name, use]) => <div key={name}><dt>{name}</dt><dd>{use}</dd></div>)}</dl>
    </div>
    {note && <p className="zevian-build-note">{note}</p>}
  </section>;
}

export const stages = [
  { id: 'score', name: 'Score', date: 'Feb to Aug 2026', summary: 'AI scores weekly reports', Panel: ScoreStage,
    idea: 'AI can score weekly reports against the goals a manager sets.',
    learned: 'One manager did not trust AI scores. Another said finding the cause was the harder job.',
    next: 'I replaced the score with a finding.',
    build: {
      approach: 'Vibe coded',
      steps: ['Turned managers’ scoring rules into SQL', 'Directed AI agents through the build', 'Tested the output and corrected the logic', 'Redesigned screens as feedback arrived'],
      tools: [
        ['Claude Code, Codex', 'Wrote most of the code'],
        ['Next.js, React', 'App and screens'],
        ['SQL, Supabase', 'Database, sign in and access rules'],
        ['Gemini API key', 'Scored the reports'],
        ['Resend', 'Sent invitation emails'],
      ],
    },
    url: 'https://demo.zevian.co/dashboard', cta: 'Open version 1' },
  { id: 'investigate', name: 'Investigate', date: 'Sep to Nov 2026', summary: 'Shows what changed and why', Panel: InvestigateStage,
    idea: 'Show what changed, the evidence and a possible reason. The manager decides.',
    learned: 'Two leads wanted it inside their existing tools. Many causes sat outside its data.',
    next: 'I stopped this version and designed for the tools teams already use.',
    build: {
      approach: 'Designed in Figma first',
      steps: ['Grouped interview notes into themes', 'Ran a three day design sprint', 'Redesigned the finding over four rounds', 'Built a prototype from the Figma file'],
      tools: [
        ['Figma', 'Tokens, components and all four rounds'],
        ['Figma MCP', 'Gave AI agents the designs to build from'],
        ['ChatGPT', 'Critique, references and state ideas'],
        ['Claude Code, Codex', 'Built the prototype'],
      ],
      note: 'This version is a front end prototype on sample data.',
    },
    url: 'https://zevian-v3.netlify.app/', cta: 'Open version 2' },
  { id: 'ask', name: 'Ask', date: 'Dec 2026 · Live', summary: 'Answers questions with sources', Panel: AskStage,
    idea: 'Managers ask in plain language and get an answer linked to its source.',
    learned: 'Three managers used it and all three liked it. One said it is really helpful even for a 4 person team.',
    next: 'Test the answers on a real team’s records.',
    build: {
      approach: 'Vibe coded',
      steps: ['Started from the Ask AI tab in version 1', 'Wrote the rules for when to answer and when to stop', 'Directed AI agents through the build', 'Tested search, refusals and figures'],
      tools: [
        ['SQL', 'Database'],
        ['API keys', 'Connections to outside services'],
        ['Resend', 'Email setup'],
        ['React', 'App and screens'],
        ['Cloudflare Workers AI', 'Writes answers in the public demo'],
      ],
      note: 'The public demo is a separate, lighter build. It uses sample data, has no database and sends no email.',
    },
    url: 'https://zevian-ask.rezahasan1198.workers.dev/#ask', cta: 'Open Zevian Ask' },
];

// Every stage stays in the page HTML so search engines and AI readers get the full story.
export default function ZevianStages() {
  const [active, setActive] = useState('ask');
  const section = useRef(null);
  const tabs = useRef([]);
  const index = stages.findIndex(stage => stage.id === active);

  useEffect(() => {
    const read = () => {
      const id = window.location.hash.slice(1);
      if (!stages.some(stage => stage.id === id)) return;
      setActive(id);
      requestAnimationFrame(() => section.current?.scrollIntoView());
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const select = (id, { scroll = false } = {}) => {
    setActive(id);
    window.history.replaceState(window.history.state, '', `#${id}`);
    if (!scroll) return;
    requestAnimationFrame(() => {
      section.current?.scrollIntoView();
      tabs.current[stages.findIndex(stage => stage.id === id)]?.focus({ preventScroll: true });
    });
  };
  const onKeyDown = event => {
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: stages.length - 1 }[event.key];
    if (target === undefined || !stages[target]) return;
    event.preventDefault();
    select(stages[target].id);
    tabs.current[target]?.focus();
  };

  return <section className="zevian-stages" ref={section} aria-labelledby="stages">
    <div className="zevian-heading">
      <h2 id="stages" tabIndex={-1}>Choose a product stage</h2>
      <p>Three versions, each built on what managers said about the last one.</p>
    </div>
    <div className="zevian-timeline" role="tablist" aria-label="Product stages" onKeyDown={onKeyDown}>
      {stages.map((stage, i) => <button key={stage.id} ref={node => { tabs.current[i] = node; }} type="button" role="tab" id={`tab-${stage.id}`}
        aria-selected={stage.id === active} aria-controls={`stage-${stage.id}`} tabIndex={stage.id === active ? 0 : -1} onClick={() => select(stage.id)}>
        <span className="zevian-timeline-date">{stage.date}</span>
        <span className="zevian-timeline-name">{i + 1}. {stage.name}</span>
        <span className="zevian-timeline-text">{stage.summary}</span>
      </button>)}
    </div>
    {stages.map((stage, i) => <div key={stage.id} className="zevian-stage" role="tabpanel" id={`stage-${stage.id}`} aria-labelledby={`tab-${stage.id}`} hidden={stage.id !== active}>
      <div className="zevian-stage-head">
        <h3>{stage.name}</h3>
        <a className="zevian-button" href={stage.url} target="_blank" rel="noreferrer">{stage.cta} <span aria-hidden="true">↗</span></a>
      </div>
      <dl className="zevian-stage-summary">
        <div><dt>Idea</dt><dd>{stage.idea}</dd></div>
        <div><dt>What I learned</dt><dd>{stage.learned}</dd></div>
        <div><dt>What came next</dt><dd>{stage.next}</dd></div>
      </dl>
      <Build {...stage.build}/>
      <stage.Panel/>
      <div className="zevian-stage-nav">
        {stages[i - 1] && <button type="button" onClick={() => select(stages[i - 1].id, { scroll: true })}><span aria-hidden="true">←</span> {stages[i - 1].name}</button>}
        {stages[i + 1] && <button type="button" onClick={() => select(stages[i + 1].id, { scroll: true })}>{stages[i + 1].name} <span aria-hidden="true">→</span></button>}
      </div>
    </div>)}
  </section>;
}
