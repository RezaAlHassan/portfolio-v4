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

// The two strongest decisions in each stage get a full width screen. The rest are one line each and open on request.
function Decision({ skill, title, image, alt, children, ...reasons }) {
  return <article className="zevian-decision">
    <header><p className="zevian-skill">{skill}</p><h4>{title}</h4></header>
    {children || <ExpandableImage src={image} alt={alt} className="showcase-expand"/>}
    <Reasons {...reasons}/>
  </article>;
}

function More({ summary, skill, children }) {
  return <details className="zevian-more">
    <summary><span>{summary}</span>{skill && <span className="zevian-skill">{skill}</span>}</summary>
    <div className="zevian-more-body">{children}</div>
  </details>;
}

function DecisionRow({ skill, title, images, ...reasons }) {
  return <More summary={title} skill={skill}>
    <div className={images.length > 1 ? 'zevian-row-images is-pair' : 'zevian-row-images'}>{images.map(([src, alt, label]) => <figure key={src}>
      <ExpandableImage src={src} alt={alt} className="showcase-expand"/>{label && <figcaption>{label}</figcaption>}
    </figure>)}</div>
    <Reasons {...reasons}/>
  </More>;
}

const fields = [
  ['report_text', 'Long text', 'Each AI judgment quotes it as proof.'],
  ['weight', 'Whole number, 0 to 100', 'Importance levels replaced typed percentages.'],
  ['manager_overall_score', 'Number, 0 to 10', 'Both scores stay on record.'],
  ['manager_override_reasoning', 'Text', 'Every change needs a reason.'],
];

function ScoreStage() {
  return <>
    <section className="zevian-data">
      <div>
        <p className="zevian-skill">Data understanding</p>
        <h4>The data told me what each screen could do</h4>
        <p>I learned each field and its type before I designed the screens.</p>
      </div>
      <table>
        <thead><tr><th scope="col">Field</th><th scope="col">Type</th><th scope="col">What it changed in the design</th></tr></thead>
        <tbody>{fields.map(([field, type, effect]) => <tr key={field}><th scope="row"><code>{field}</code></th><td>{type}</td><td>{effect}</td></tr>)}</tbody>
      </table>
    </section>
    <Decision skill="AI behaviour" title="AI reviews the writing, never the numbers"
      image="/showcase/zevian-numbers.webp" alt="Report with number criteria compared to targets above judgment criteria with quotes"
      problem="A manager wanted to see real numbers beside the scores."
      decision="Fixed rules compare each number with its target."
      tradeOff="Managers keep targets up to date."/>
    <Decision skill="Human control" title="Managers can overrule the AI"
      image="/showcase/zevian-override.webp" alt="Score override window with a new score and a required reason"
      problem="Managers will not trust a score they cannot change."
      decision="Managers can change any score and must give a reason."
      tradeOff="Each change takes extra effort."/>
    <div className="zevian-rows">
      <DecisionRow skill="AI safety" title="Every claim needs proof"
        images={[['/showcase/zevian-proof.webp', 'One scored criterion with a quote from the report as evidence and a coaching note below']]}
        problem="People could win points with polished writing."
        decision="Each score points to a quote. Vague claims score less."
        tradeOff="Good work with little detail scores lower."/>
      <DecisionRow skill="Interaction design" title="Setup asks for one choice at a time"
        images={[['/showcase/zevian-kpi-flow.webp', 'KPI setup before and after: one long form, then a two-step flow with presets and an AI builder']]}
        problem="One long form asked for goals, rules and percentages."
        decision="Two steps, with presets and importance levels."
        tradeOff="Managers lost exact control of the weights."/>
      <DecisionRow skill="Visual hierarchy" title="The dashboard has one starting point"
        images={[['/showcase/zevian-dashboard-before.webp', 'Earlier dashboard with four equal metric cards and a flag on every row', 'Before'], ['/showcase/zevian-dashboard-after.webp', 'Later dashboard with one main team score, one reporting bar and a team summary', 'After']]}
        problem="Four similar cards gave no clue what to check first."
        decision="One team score leads the page."
        tradeOff="Detail moved one click away."/>
      <DecisionRow skill="Information architecture" title="One text box holds everything the AI reads"
        images={[['/showcase/zevian-memory.webp', 'Project Memory: one text box holding everything the AI reads, with an update button']]}
        problem="Managers asked which of three fields changed the score."
        decision="The manager reads and updates it in one place."
        tradeOff="The AI gets less structure."/>
      <DecisionRow skill="Status design" title="Badges appear only for exceptions"
        images={[['/showcase/zevian-badges-before.webp', 'People list where every row has the same two green badges', 'Before'], ['/showcase/zevian-badges-after.webp', 'People list where only two people who need attention have a badge', 'After']]}
        problem="Every row had the same two green badges."
        decision="A filled badge is a status. An outlined badge is a trend."
        tradeOff="No badge has to mean no problem."/>
      <DecisionRow skill="Employee trust" title="People see how they are scored"
        images={[['/showcase/zevian-submit.webp', 'Report form with the criteria and weights listed above the writing area']]}
        problem="People resist a score when they cannot see how it works."
        decision="Employees see the criteria first and can score a draft."
        tradeOff="People may write to the criteria."/>
      <More summary="Technical setup">
        <dl className="zevian-tech">
          <div><dt>Data</dt><dd>SQL on Supabase, with three access levels.</dd></div>
          <div><dt>API keys</dt><dd>Resend for invitation emails and Gemini for scoring.</dd></div>
          <div><dt>Build</dt><dd>Next.js and React, built with Claude Code and Codex.</dd></div>
        </dl>
      </More>
    </div>
  </>;
}

function InvestigateStage() {
  return <>
    <Decision skill="Evidence design" title="Four rounds separated the change from its cause"
      problem="Managers could see a drop. They could not see where or why."
      decision="Each finding shows what changed, where, why and what to do next.">
      <EvidenceSlider label="Four rounds of the Zevian finding" slideLabels={['Round 1', 'Round 2', 'Round 3', 'Final']}>
        <figure>
          <ExpandableImage src="/corrected/zevian-overview.png" alt="Round 1: a finding with its signals and a decision in one drawer"/>
          <figcaption><strong>Compare with normal</strong><span>Heard: the first signal is a change from normal. Each finding uses the rep’s own baseline.</span></figcaption>
        </figure>
        <figure>
          <ExpandableImage src="/showcase/zevian-round-2.webp" alt="Round 2: the finding before and after employee and manager context is added"/>
          <figcaption><strong>Add what the data cannot show</strong><span>Heard: after a drop, talk to the rep. Employee context became an option.</span></figcaption>
        </figure>
        <figure>
          <ExpandableImage src="/showcase/zevian-round-3.webp" alt="Round 3: a finding with cause, comparison, decision and source records"/>
          <figcaption><strong>Say when a cause is unconfirmed</strong><span>Heard: managers do not trust AI. Causes and source records sit apart.</span></figcaption>
        </figure>
        <figure>
          <ExpandableImage src="/showcase/zevian-final.webp" alt="Final finding: replies held at 200 while meetings fell from 40 to 24"/>
          <figcaption><strong>Show where the change happened</strong><span>Heard: alerts are not enough. The finding shows where conversion broke.</span></figcaption>
        </figure>
      </EvidenceSlider>
    </Decision>
    <Decision skill="Flow design" title="I cut two setup steps because teams wanted integrations"
      image="/showcase/zevian-setup-flow.webp" alt="Setup flow cut from four manual steps to findings that arrive on their own"
      problem="Teams wanted integrations and more business context."
      decision="The design takes findings from connected tools. The manager starts at the review."/>
    <p className="zevian-system-link"><a href="#system">See the design system behind this version</a></p>
    <div className="zevian-rows">
      <DecisionRow skill="Interaction states" title="One drawer handles missing and unfinished information"
        images={[['/showcase/zevian-states.webp', 'Two states of the finding drawer: one lists several possible causes, the other shows the source messages behind one cause']]}
        problem="A finding can have many causes or none. Managers also leave notes unfinished."
        decision="One drawer covers every case, shows missing records and keeps unsaved notes."/>
      <DecisionRow skill="Edge cases" title="Managers confirm only unclear matches"
        images={[['/showcase/zevian-match.webp', 'Zevian asks which person J Rahman should be linked to, with two possible matches and a skip option']]}
        problem="Two people can share a name."
        decision="Clear matches are automatic. The manager confirms the rest."/>
      <More summary="Technical setup">
        <dl className="zevian-tech">
          <div><dt>Figma MCP</dt><dd>Gave Claude Code and Codex my tokens, components and screens.</dd></div>
          <div><dt>References</dt><dd>Notion for the drawer, Attio for the rows.</dd></div>
          <div><dt>Prototype</dt><dd>Front end only, on sample data.</dd></div>
        </dl>
      </More>
    </div>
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
    <Decision skill="AI trust" title="Every answer links to its source"
      image="/showcase/zevian-ask-answer.webp" alt="Zevian Ask answering a question about a wrong refund period, with the source call record open below"
      problem="A wrong answer can lead to a wrong decision about a person."
      decision="The call, email or meeting opens under the answer."
      tradeOff="Answers without a source are not shown."/>
    <Decision skill="Failure states" title="Ask stops when it has no evidence"
      image="/showcase/zevian-ask-declined.webp" alt="Zevian Ask declines a salary question because the connected tools hold nothing on it"
      problem="AI chats often answer without evidence."
      decision="Ask says it found nothing and suggests other questions."
      tradeOff="More questions go unanswered."/>
    <div className="zevian-rows">
      <DecisionRow skill="Product scope" title="Ask fits the tools teams already have"
        images={[['/showcase/zevian-ask-tools.webp', 'Connected tools: HubSpot, Gmail and Google Calendar, each with a switch']]}
        problem="Managers did not want another place to enter data."
        decision="Ask is designed around HubSpot, Gmail and Google Calendar. The demo uses sample connections."
        tradeOff="Answers depend on what those tools record."/>
      <DecisionRow skill="Notification design" title="A Monday email shows the week’s changes"
        images={[['/showcase/zevian-ask-digest.webp', 'Monday digest with calls closed, close rate, missed call backs and changes for two people']]}
        problem="Managers did not need another dashboard."
        decision="The email shows what changed and who needs attention."
        tradeOff="There is less to browse."/>
      <DecisionRow skill="Responsible AI" title="Profiles describe strengths without a score"
        images={[['/showcase/zevian-ask-profile.webp', 'Profile of a sample agent with strengths, each linked to the records behind it']]}
        problem="Version 1 reduced a person to a number."
        decision="A profile lists up to three strengths, each backed by two records."
        tradeOff="Managers cannot rank people."/>
      <More summary="Technical setup">
        <h5>How each answer is checked</h5>
        <ol className="zevian-steps">{answerSteps.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}</ol>
        <dl className="zevian-tech">
          <div><dt>Build</dt><dd>React and Cloudflare Workers AI, built with AI agents.</dd></div>
          <div><dt>Data</dt><dd>Invented sample data. No database or email.</dd></div>
        </dl>
      </More>
    </div>
  </>;
}

export const stages = [
  { id: 'score', name: 'Score', date: 'Feb to Aug 2026', summary: 'AI scores weekly reports', Panel: ScoreStage,
    focus: 'Vibe coded. I decided what AI should judge and what stays with the manager.',
    idea: 'I assumed AI could score weekly reports.',
    learned: 'Self reports are biased. Scores hide real data.',
    next: 'I replaced the score with findings.',
    url: 'https://demo.zevian.co/dashboard' },
  { id: 'investigate', name: 'Investigate', date: 'Sep to Nov 2026', summary: 'Shows what changed and why', Panel: InvestigateStage,
    focus: 'Designed in Figma, then built through Figma MCP.',
    idea: 'Show what changed and why. The manager decides.',
    learned: 'Alerts are not enough. Managers want the cause.',
    next: 'I combined both versions into Ask.',
    url: 'https://zevian-v3.netlify.app/' },
  { id: 'ask', name: 'Ask', date: 'Dec 2026 · Live', summary: 'Answers questions with sources', Panel: AskStage,
    focus: 'Vibe coded. I decided when AI should answer and when it should stop.',
    idea: 'Ask a question, get an answer with its source.',
    learned: 'Three managers used it and all three liked it.',
    next: 'Launch with the most requested connections.',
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
      <h2 id="stages" tabIndex={-1}>Each version taught me what to build next</h2>
      <p>Choose a version to see its decisions.</p>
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
