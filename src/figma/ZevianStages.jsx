import React, { useEffect, useRef, useState } from 'react';
import EvidenceSlider from '../EvidenceSlider';
import { ExpandableImage } from '../LegacyPortfolio';

function Reasons({ problem, decision, tradeOff }) {
  return <dl>
    <div><dt>Problem</dt><dd>{problem}</dd></div>
    <div><dt>Decision</dt><dd>{decision}</dd></div>
    {tradeOff && <div><dt>Trade-off</dt><dd>{tradeOff}</dd></div>}
  </dl>;
}

// Score and Ask are about product decisions, so the reasoning leads and the screen is supporting evidence.
function Decision({ skill, title, images, ...reasons }) {
  return <li className="zevian-decision">
    <div><p className="zevian-skill">{skill}</p><h4>{title}</h4><Reasons {...reasons}/></div>
    <div className="zevian-decision-images">{images.map(([src, alt, label]) => <figure key={src}>
      <ExpandableImage src={src} alt={alt} className="showcase-expand"/>{label && <figcaption>{label}</figcaption>}
    </figure>)}</div>
  </li>;
}

// Investigate is about interface design, so the screen leads.
function DesignProblem({ skill, title, image, alt, children, ...reasons }) {
  return <article className="zevian-design">
    <header><p className="zevian-skill">{skill}</p><h4>{title}</h4></header>
    {children || <ExpandableImage src={image} alt={alt} className="showcase-expand"/>}
    <Reasons {...reasons}/>
  </article>;
}

function More({ summary, children }) {
  return <details className="zevian-more"><summary>{summary}</summary><div className="zevian-more-body">{children}</div></details>;
}

const fields = [
  ['report_text', 'Long text', 'AI reads it, so each judgment quotes it as proof.'],
  ['weight', 'Whole number, 0 to 100', 'Importance levels replaced typed percentages.'],
  ['manager_overall_score', 'Number, 0 to 10', 'It is stored apart from the AI score, so both stay on record.'],
  ['manager_override_reasoning', 'Text', 'The form asks for a reason with every change.'],
];

function ScoreStage() {
  return <>
    <section className="zevian-data">
      <div>
        <p className="zevian-skill">Data understanding</p>
        <h4>I learned the data before I designed the screens</h4>
        <p>I worked with the tables behind the first prototype. Knowing each field’s type and what it belonged to told me what a screen could show, edit or compare.</p>
      </div>
      <table>
        <thead><tr><th scope="col">Field</th><th scope="col">Type</th><th scope="col">What it changed in the design</th></tr></thead>
        <tbody>{fields.map(([field, type, effect]) => <tr key={field}><th scope="row"><code>{field}</code></th><td>{type}</td><td>{effect}</td></tr>)}</tbody>
      </table>
    </section>
    <ol className="zevian-decisions">
      <Decision skill="AI behaviour" title="Check numbers without AI"
        images={[['/showcase/zevian-numbers.webp', 'Report with number criteria compared to targets above judgment criteria with quotes']]}
        problem="A manager wanted the numbers the team already reported beside the scores."
        decision="Fixed rules check numbers against a target. AI only reviews written work."
        tradeOff="Managers learn two types of criteria and keep targets up to date."/>
      <Decision skill="AI safety" title="Ask for proof behind every claim"
        images={[['/showcase/zevian-proof.webp', 'One scored criterion with a quote from the report as evidence and a coaching note below']]}
        problem="An AI that rewards polished writing teaches people to polish reports."
        decision="Each judgment score points to a quote. Vague claims score less, and repeated reports are flagged."
        tradeOff="A short report about good work scores lower until the person adds detail."/>
      <Decision skill="Human control" title="Let managers overrule the AI"
        images={[['/showcase/zevian-override.webp', 'Score override window with a new score and a required reason']]}
        problem="A manager who cannot change a score will not trust it for decisions about people."
        decision="Managers can change any score. A reason is required and both scores stay on record."
        tradeOff="Each change takes extra effort."/>
    </ol>
    <section className="zevian-data zevian-assumptions">
      <div>
        <p className="zevian-skill">Discovery</p>
        <h4>What I assumed and what I heard</h4>
        <p>I built version 1 on my own assumptions, then showed it to three people. Their answers led to version 2.</p>
      </div>
      <table>
        <thead><tr><th scope="col">What I assumed</th><th scope="col">What I heard</th><th scope="col">Who said it</th></tr></thead>
        <tbody>{assumptions.map(([assumed, heard, who]) => <tr key={assumed}><th scope="row">{assumed}</th><td>{heard}</td><td>{who}</td></tr>)}</tbody>
      </table>
    </section>
    <More summary="Show 5 more decisions">
      <ol className="zevian-decisions">
        <Decision skill="Interaction design" title="Ask for one choice at a time"
          images={[['/showcase/zevian-kpi-flow.webp', 'KPI setup before and after: one long form, then a two-step flow with presets and an AI builder']]}
          problem="Managers set a goal and its scoring rules in one long form. Their percentages had to add up to 100."
          decision="I split setup into two steps. Importance levels replaced percentages, and presets replaced the blank form."
          tradeOff="Managers lost exact control of the weights."/>
        <Decision skill="Visual hierarchy" title="Give the dashboard one starting point"
          images={[['/showcase/zevian-dashboard-before.webp', 'Earlier dashboard with four equal metric cards and a flag on every row', 'Before'], ['/showcase/zevian-dashboard-after.webp', 'Later dashboard with one main team score, one reporting bar and a team summary', 'After']]}
          problem="Four similar cards and a flag on every row gave no clue what to check first."
          decision="One team score leads the page. All report statuses sit in one bar."
          tradeOff="Detail moved one click away."/>
        <Decision skill="Information architecture" title="Merge three AI fields into one"
          images={[['/showcase/zevian-memory.webp', 'Project Memory: one text box holding everything the AI reads, with an update button']]}
          problem="Instructions, project description and knowledge base were separate. Managers asked which one changed the score."
          decision="One text box holds everything the AI reads. It changes only when the manager updates it."
          tradeOff="The AI gets less structure."/>
        <Decision skill="Status design" title="Keep badges for exceptions"
          images={[['/showcase/zevian-badges-before.webp', 'People list where every row has the same two green badges', 'Before'], ['/showcase/zevian-badges-after.webp', 'People list where only two people who need attention have a badge', 'After']]}
          problem="Every row had the same two green badges, so the person who needed attention did not stand out."
          decision="Badges appear only for exceptions. A filled badge is a status and an outlined badge is a trend."
          tradeOff="Managers have to trust that no badge means no problem."/>
        <Decision skill="Employee trust" title="Show people how they are scored"
          images={[['/showcase/zevian-submit.webp', 'Report form with the criteria and weights listed above the writing area']]}
          problem="People resist a score when they cannot see how it works."
          decision="Employees see the criteria and weights before they write. They can score a draft and revise it before they submit."
          tradeOff="People write to the criteria, so the proof rules have to hold."/>
      </ol>
    </More>
    <More summary="Technical setup">
      <dl className="zevian-tech">
        <div><dt>Data</dt><dd>SQL on Supabase. Every employee, project, KPI and report belongs to one organisation, and three access levels decide who sees what.</dd></div>
        <div><dt>API keys</dt><dd>They connect the application to Resend for invitation emails and to Gemini for report scoring.</dd></div>
        <div><dt>Build</dt><dd>Next.js and React. I directed Claude Code and Codex, tested the output and corrected the logic.</dd></div>
      </dl>
    </More>
  </>;
}

// Every row comes from the interview notes Reza supplied: three about version 1, two about version 2.
const assumptions = [
  ['Weekly reports show how someone is doing', 'Self reports are biased and miss real activity. Time off the dialler also costs money.', 'Head of sales, outbound agency owner'],
  ['A score makes performance easy to compare', 'A 1 to 10 score hides the raw numbers a manager wants to compare.', 'Outbound agency owner'],
  ['The score shows who is doing well', 'One great lead can matter more than any metric in a report.', 'Startup founder'],
];
const interviewFindings = [
  ['Version 1', '3 interviews', [
    ['Self reports are biased', 'Employees no longer write reports. Findings come from CRM and outreach records.', 'Setup flow'],
    ['A score hides the raw numbers', 'I removed the score. Each finding shows the numbers behind it.', 'Round 1'],
  ]],
  ['Version 2', '2 interviews', [
    ['The first signal is a change from someone’s normal pattern', 'Each finding compares a person with their own four week baseline.', 'Round 1'],
    ['After a drop, the next step is to listen to calls or talk to the rep', 'The manager can ask the employee for context and add their own.', 'Round 2'],
    ['“Flagging and giving alert is fine but not really helpful”', 'The finding shows where conversion broke. One specific suggestion replaces a list of options.', 'Final'],
  ]],
];

function InvestigateStage() {
  return <>
    <section className="zevian-data zevian-findings">
      <div>
        <p className="zevian-skill">Discovery</p>
        <h4>What I heard and what I changed</h4>
        <p>Three interviews about version 1 set the direction. Two more shaped the design rounds.</p>
      </div>
      <table>
        <thead><tr><th scope="col">Interviews about</th><th scope="col">What I heard</th><th scope="col">What I changed</th><th scope="col">Where it shows</th></tr></thead>
        {interviewFindings.map(([version, count, rows]) => <tbody key={version}>{rows.map(([finding, change, place], index) => <tr key={finding}>
          {index === 0 && <th scope="rowgroup" rowSpan={rows.length}>{version}<small>{count}</small></th>}<td>{finding}</td><td>{change}</td><td>{place}</td>
        </tr>)}</tbody>)}
      </table>
      <p className="zevian-system-link"><a href="#research">See the interview board</a></p>
    </section>
    <DesignProblem skill="Evidence design" title="Separate the change from its cause"
      problem="Managers could see that results dropped. They could not see where, or how sure the system was about the reason."
      decision="Each finding shows what changed, where it changed, the possible reasons and the next step, in that order. It took four rounds.">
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
    </DesignProblem>
    <DesignProblem skill="Interaction states" title="Design for missing and unfinished information"
      image="/showcase/zevian-states.webp" alt="Two states of the finding drawer: one lists several possible causes, the other shows the source messages behind one cause"
      problem="A finding can have several causes, one cause or none. A manager can also leave halfway through a note."
      decision="One drawer covers every case. Details open only when needed, missing records say so, a sent request cannot be sent twice and an unsaved note survives closing the drawer."/>
    <DesignProblem skill="Flow design" title="Cut the setup work"
      image="/showcase/zevian-setup-flow.webp" alt="Setup flow cut from four manual steps to findings that arrive on their own"
      problem="A head of sales wanted data to arrive on its own, without manual input."
      decision="I removed two setup steps, so findings arrive on their own."/>
    <DesignProblem skill="Edge cases" title="Ask only about unclear matches"
      image="/showcase/zevian-match.webp" alt="Zevian asks which person J Rahman should be linked to, with two possible matches and a skip option"
      problem="Two people in the data can share a name, and a wrong match puts results on the wrong person."
      decision="In the uploaded data flow, clear matches are handled automatically. The manager confirms the uncertain ones, or skips them for now."/>
    <p className="zevian-system-link"><a href="#system">See the design system behind this version</a></p>
    <More summary="Technical setup">
      <dl className="zevian-tech">
        <div><dt>Figma MCP</dt><dd>Gave Claude Code and Codex the tokens, components and screens to build from.</dd></div>
        <div><dt>References</dt><dd>Notion for the drawer and Attio for scanning rows. I used ChatGPT to critique layouts and list states.</dd></div>
        <div><dt>Prototype</dt><dd>Front end only, on sample data.</dd></div>
      </dl>
    </More>
  </>;
}

const answerSteps = [
  ['Limit the search', 'Only the chosen people, dates and tools are read.'],
  ['Count in code', 'Call totals and rates are calculated, never guessed by the AI.'],
  ['Check coverage', 'If the records do not cover the question, Ask stops here.'],
  ['Find the records', 'Keyword and meaning search run together. Weak matches are cut.'],
  ['Answer with sources', 'An answer with a missing or invented source is thrown away.'],
];

function AskStage() {
  return <>
    <ol className="zevian-decisions">
      <Decision skill="AI trust" title="Make every answer traceable"
        images={[['/showcase/zevian-ask-answer.webp', 'Zevian Ask answering a question about a wrong refund period, with the source call record open below']]}
        problem="A wrong answer about a person can lead to a wrong decision about them."
        decision="Every answer links to the call, email or meeting behind it. An answer without a real source is never shown."
        tradeOff="Some answers are thrown away."/>
      <Decision skill="Failure states" title="Stop when there is no evidence"
        images={[['/showcase/zevian-ask-declined.webp', 'Zevian Ask declines a salary question because the connected tools hold nothing on it']]}
        problem="A general AI chat answers even when it has nothing to go on."
        decision="Ask shows where it looked, says it found nothing and suggests questions it can answer."
        tradeOff="More questions go unanswered."/>
      <Decision skill="Product scope" title="Use the tools teams already have"
        images={[['/showcase/zevian-ask-tools.webp', 'Connected tools: HubSpot, Gmail and Google Calendar, each with a switch']]}
        problem="Managers did not want another place to enter data."
        decision="Ask is designed around HubSpot, Gmail and Google Calendar. A manager can turn any tool off. The demo uses sample connections."
        tradeOff="Answers depend on what those tools record."/>
      <Decision skill="Notification design" title="Send the week’s changes on Monday"
        images={[['/showcase/zevian-ask-digest.webp', 'Monday digest with calls closed, close rate, missed call backs and changes for two people']]}
        problem="Managers wanted updates without another dashboard to check."
        decision="A Monday email design shows what changed, who needs attention and what is stuck, with links to the records."
        tradeOff="There is less to browse."/>
      <Decision skill="Responsible AI" title="Describe strengths without a score"
        images={[['/showcase/zevian-ask-profile.webp', 'Profile of a sample agent with strengths, each linked to the records behind it']]}
        problem="Version 1 reduced a person to a number."
        decision="A profile lists up to three strengths. Each needs at least two records, and records that disagree can remove it."
        tradeOff="Managers cannot rank people."/>
    </ol>
    <More summary="Technical setup">
      <h5>How each answer is checked</h5>
      <ol className="zevian-steps">{answerSteps.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}</ol>
      <dl className="zevian-tech">
        <div><dt>Build</dt><dd>React, with answers written by Cloudflare Workers AI. I directed AI agents and tested search, refusals and figures.</dd></div>
        <div><dt>Data</dt><dd>The public demo runs on invented sample data. It has no database and sends no email.</dd></div>
      </dl>
    </More>
  </>;
}

export const stages = [
  { id: 'score', name: 'Score', date: 'Feb to Aug 2026', summary: 'AI scores weekly reports', Panel: ScoreStage,
    focus: 'Vibe coded prototype. The work here is deciding what AI should judge and what stays with the manager.',
    idea: 'I assumed AI could score weekly reports against a manager’s goals and show who needs help.',
    learned: 'Self reports are biased, and a score hides the numbers managers compare.',
    next: 'I replaced the score with a finding built on work records.',
    url: 'https://demo.zevian.co/dashboard' },
  { id: 'investigate', name: 'Investigate', date: 'Sep to Nov 2026', summary: 'Shows what changed and why', Panel: InvestigateStage,
    focus: 'Designed in Figma first, then built through Figma MCP. The work here is turning interview findings into an interface.',
    idea: 'Show what changed, the evidence and a possible reason. The manager decides.',
    learned: 'A sales lead already had the numbers. They wanted the cause and a useful next step.',
    next: 'I stopped this version and let managers ask questions across the tools they use.',
    url: 'https://zevian-v3.netlify.app/' },
  { id: 'ask', name: 'Ask', date: 'Dec 2026 · Live', summary: 'Answers questions with sources', Panel: AskStage,
    focus: 'Vibe coded product. The work here is deciding when AI should answer and when it should stop.',
    idea: 'Managers ask in plain language and get an answer linked to its source.',
    learned: 'Three managers used it and all three liked it. One said it is really helpful even for a 4 person team.',
    next: 'Test the answers on a real team’s records.',
    url: 'https://zevian-ask.rezahasan1198.workers.dev/#ask' },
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
      <p>Version 1 tested my assumption. Each later version came from what people told me.</p>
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
        <div><h3>{stage.name}</h3><p>{stage.focus}</p></div>
        <a className="zevian-open" href={stage.url} target="_blank" rel="noreferrer">Open {stage.name} <span aria-hidden="true">↗</span></a>
      </div>
      <dl className="zevian-stage-summary">
        <div><dt>Idea</dt><dd>{stage.idea}</dd></div>
        <div><dt>What I learned</dt><dd>{stage.learned}</dd></div>
        <div><dt>What came next</dt><dd>{stage.next}</dd></div>
      </dl>
      <stage.Panel/>
      <div className="zevian-stage-nav">
        {stages[i - 1] && <button type="button" onClick={() => select(stages[i - 1].id, { scroll: true })}><span aria-hidden="true">←</span> {stages[i - 1].name}</button>}
        {stages[i + 1] && <button type="button" onClick={() => select(stages[i + 1].id, { scroll: true })}>{stages[i + 1].name} <span aria-hidden="true">→</span></button>}
      </div>
    </div>)}
  </section>;
}
