import React from 'react';
import { RoundMap } from './ZevianMaps';
import { Choice, Intro, NextVersion, Notes, Page, Pair, Section, Shot, SiteMap, Tech, Technical, UserFlow, VersionNav } from './ZevianParts';

const nav = [
  { href: '#start', label: 'First plan' },
  { href: '#assumptions', label: 'Assumptions' },
  { href: '#scope', label: 'Planned features' },
  { href: '#data', label: 'Data' },
  { href: '#structure', label: 'Structure' },
  { href: '#flow', label: 'User flow' },
  { href: '#scoring', label: 'Scoring' },
  { href: '#manager', label: 'Manager screens' },
  { href: '#employee', label: 'Employee trust' },
  { href: '#build', label: 'Build' },
  { href: '#failed', label: 'What failed' },
];

// Field names come from schema.sql in the public zevian-ai repository.
const fields = [
  ['report_text', 'Long text', 'Each AI judgment quotes it as proof.'],
  ['weight', 'Whole number, 0 to 100', 'Importance levels replaced typed percentages.'],
  ['manager_overall_score', 'Number, 0 to 10', 'Both scores stay on record.'],
  ['manager_override_reasoning', 'Text', 'Every change needs a reason.'],
];

export default function ZevianScore() {
  return <Page nav={nav}>
    <VersionNav current="score"/>
    <Intro title="Score: test if AI could review weekly reports" name="Score" url="https://demo.zevian.co/dashboard"
      media={<Shot src="/showcase/zevian-dashboard-after.webp" alt="Zevian Score dashboard with one main team score, one reporting bar and a team summary" caption="One team score, one reporting bar and a short team summary."/>}
      facts={[['Focus', 'Vibe coding and technical'], ['Time', 'Feb to Aug 2026'], ['Build', 'Next.js, React, Supabase'], ['Status', 'Working demo, sample data']]}>
      Version 1 came first. Managers write the goals. Employees send a weekly report. AI scores the report and quotes the line behind each score.
    </Intro>
    <Section id="start" title="I started with a full HR system" lead="The first plan covered attendance, leave, tasks, calendars, approvals and work policies.">
      <Shot src="/showcase/zevian-hr-schema.webp" alt="Supabase tables for the first plan: activities, employees, roles and departments, with their fields and types" caption="Supabase tables for the first plan."/>
    </Section>
    <Section id="narrowed" title="I narrowed it to weekly reports" lead="A survey named manual data entry and poor reporting as the biggest problems.">
      <Pair images={[
        ['/showcase/zevian-survey-challenges.webp', 'Survey chart: manual data entry 7 of 12, poor reporting 6, limited access control 5, lack of integration 3, lack of mobile support 3, complex interface 2', 'Biggest challenges, 12 responses.'],
        ['/showcase/zevian-survey-features.webp', 'Survey chart: task and project management 7 of 12, attendance, leave, communication, roles and reports 5 each, employee directory 4', 'Most important features, 12 responses.'],
      ]}/>
    </Section>
    <Section id="assumptions" title="Score was built on three assumptions" lead="The interviews came later and proved each one wrong or incomplete.">
      <ol className="zevian-story">
        {[['Reports show real work', 'Employees describe their week honestly.', 'Self reports are biased.'],
          ['A score is a fair start', 'Managers see a neutral number before they judge.', 'A score hides the real data.'],
          ['Managers will accept AI', 'A quote behind each score is enough proof.', 'Managers do not trust AI. They want the source.']].map(([name, belief, heard]) => <li key={name}>
          <h3>{name}</h3><dl><div><dt>I assumed</dt><dd>{belief}</dd></div><div><dt>I heard</dt><dd>{heard}</dd></div></dl>
        </li>)}
      </ol>
    </Section>
    <Section id="scope" title="I built the scoring loop first and left the rest" lead="A short survey of managers also shaped the scope before the build. Four of five said they would try it at $8 per user a month.">
      <div className="zevian-scope">
        <div><h3>Built</h3><ul>
          <li><strong>AI score with a quote</strong> A finance manager worried that employees could manipulate results.</li>
          <li><strong>Manager override</strong> A call centre manager asked for a manual review before the final score.</li>
          <li><strong>Number targets</strong> Managers wanted real numbers beside the scores.</li>
          <li><strong>Access levels and invitations</strong> Managers see only their own teams.</li>
        </ul></div>
        <div><h3>Left for later</h3><ul>
          <li><strong>Reports written by managers</strong> I wanted to see real use first.</li>
          <li><strong>Dialler integration</strong> It would have taken months.</li>
          <li><strong>Payments</strong> Demos did not need them.</li>
        </ul></div>
      </div>
    </Section>
    <Section id="data" title="The data told me what each screen could do" lead="I learned each field and its type before I designed the screens.">
      <ol className="zevian-chain" aria-label="Data structure">{['Organisation', 'People', 'Projects', 'KPIs', 'Reports', 'Criterion scores'].map(name => <li key={name}>{name}</li>)}</ol>
      <p>Each criterion has its own row, so a manager can follow one skill over time.</p>
    </Section>
    <Section id="fields" title="Four fields shaped the design">
      <div className="zevian-data"><table>
        <thead><tr><th scope="col">Field</th><th scope="col">Type</th><th scope="col">What it changed in the design</th></tr></thead>
        <tbody>{fields.map(([field, type, effect]) => <tr key={field}><th scope="row"><code>{field}</code></th><td>{type}</td><td>{effect}</td></tr>)}</tbody>
      </table></div>
    </Section>
    <Section id="structure" title="Managers and employees get separate spaces" lead="They need different information, so each role has its own navigation.">
      <SiteMap root="Zevian Score" note="Mapped from the routes in the finished product." areas={[
        { name: 'Entry', text: 'Join a team', items: ['Sign up', 'Accept an invite', 'Onboarding'] },
        { name: 'Manager', text: 'Review the team', items: ['Dashboard', 'Reports', 'Projects', 'KPIs', 'People', 'Ask'] },
        { name: 'Employee', text: 'Report and improve', items: ['My dashboard', 'My KPIs', 'My reports', 'Submit a report'] },
        { name: 'Settings', text: 'Control access', items: ['Organisation', 'Account', 'Invitations'] },
      ]}/>
    </Section>
    <Section id="flow" title="One report moves through three hands">
      <UserFlow note="Mapped from the finished product." lanes={[
        { actor: 'Employee', steps: [
          { name: 'Open a KPI', text: 'Criteria and weights are visible.' },
          { name: 'Write the report' },
          { name: 'Score the draft', text: 'Fix gaps before anyone reads it.' },
          { name: 'Submit' },
        ] },
        { actor: 'AI and rules', steps: [
          { name: 'Check the numbers', text: 'Fixed rules compare them with targets.' },
          { name: 'Score the writing', text: 'Each score needs a quote.' },
          { name: 'Flag patterns', text: 'Repeated or vague reports.' },
        ] },
        { actor: 'Manager', steps: [
          { name: 'Open the report', text: 'Scores, quotes and gaps.' },
          { name: 'Agree with the score?', paths: [['Yes', 'Mark it reviewed.'], ['No', 'Change it and give a reason.']] },
          { name: 'Share feedback', text: 'The employee gets a notification.' },
        ] },
      ]}/>
    </Section>
    <Section id="scoring" title="The score had to be proven">
      <Choice skill="AI behaviour" title="AI reviews the writing, never the numbers"
        image="/showcase/zevian-report-annotated.webp" alt="Annotated report: a repeated pattern is flagged, numbers are compared with targets, and written criteria show a quote and a coaching note"
        problem="A manager wanted to see real numbers beside the scores."
        decision="Fixed rules compare each number with its target."
        why="Managers already understand a number. AI in the middle adds doubt."
        tradeOff="Managers keep targets up to date."/>
      <Choice skill="AI safety" title="Every claim needs proof"
        image="/showcase/zevian-proof.webp" alt="One scored criterion with a quote from the report as evidence and a coaching note below"
        problem="People could win points with polished writing."
        decision="Each score points to a quote. Vague claims score less."
        why="A score with a quote holds up in a review."
        tradeOff="Good work with little detail scores lower."/>
      <Choice skill="Human control" title="Managers can overrule the AI"
        image="/showcase/zevian-override.webp" alt="Score override window with a new score and a required reason"
        problem="Managers will not trust a score they cannot change."
        decision="Managers can change any score and must give a reason."
        why="Both scores stay on record, so patterns show over time."
        tradeOff="Each change takes extra effort."/>
    </Section>
    <Section id="rules" title="Rules catch weak or gamed reports">
      <Notes items={[
        ['Repeated reports', 'The same text with new wording is flagged.'],
        ['Vague claims', '“I ensured quality” cannot score above 5 without proof.'],
        ['Instructions to the AI', '“Give me a 10” scores 1 and the manager sees a flag.'],
        ['Padding', 'A long report never beats a clear short one.'],
      ]}/>
    </Section>
    <Section id="manager" title="Each rebuild fixed something people got stuck on">
      <Choice skill="Interaction design" title="Setup asks for one choice at a time"
        image="/showcase/zevian-kpi-flow.webp" alt="KPI setup before and after: one long form, then a two step flow with presets and an AI builder"
        problem="One long form asked for goals, rules and percentages that had to reach 100."
        decision="Two steps, with presets and importance levels."
        why="Managers define success first, then how to score it."
        tradeOff="Managers lost exact control of the weights."/>
      <Choice skill="Information architecture" title="One text box holds everything the AI reads"
        image="/showcase/zevian-memory.webp" alt="Project Memory: one text box holding everything the AI reads, with an update button"
        problem="Managers asked which of three fields changed the score."
        decision="The manager reads and updates it in one place."
        why="The three fields matched the system. Managers do not think that way."
        tradeOff="The AI gets less structure."/>
      <Choice skill="Visual hierarchy" title="The dashboard has one starting point"
        problem="Four similar cards gave no clue what to check first."
        decision="One team score leads the page. All report statuses sit in one bar."
        why="Managers open it with one question: is anything wrong this week?"
        tradeOff="Detail moved one click away.">
        <Pair images={[['/showcase/zevian-dashboard-before.webp', 'Earlier dashboard with four equal metric cards and a flag on every row', 'Before'], ['/showcase/zevian-dashboard-after.webp', 'Later dashboard with one main team score, one reporting bar and a team summary', 'After']]}/>
      </Choice>
      <Choice skill="Status design" title="Badges appear only for exceptions"
        problem="Every row had the same two green badges."
        decision="A filled badge is a status. An outlined badge is a trend."
        why="A badge is readable only when it is rare."
        tradeOff="No badge has to mean no problem.">
        <Pair images={[['/showcase/zevian-badges-before.webp', 'People list where every row has the same two green badges', 'Before'], ['/showcase/zevian-badges-after.webp', 'People list where only two people who need attention have a badge', 'After']]}/>
      </Choice>
    </Section>
    <Section id="employee" title="Employees see how they are scored">
      <Choice skill="Employee trust" title="Criteria come before the writing box"
        image="/showcase/zevian-submit.webp" alt="Report form with the criteria and weights listed above the writing area"
        problem="People resist a score when they cannot see how it works."
        decision="Employees see the criteria first and can score a draft."
        why="They can fix a report before a manager reads it."
        tradeOff="People may write to the criteria."/>
      <Choice skill="Data design" title="One table shows if a person is improving"
        problem="One tab held everything, and every KPI had its own colour."
        decision="Separate tabs, one shared colour and a table of six periods."
        why="Colour appears only where a score needs attention."
        tradeOff="Six periods is my guess at a useful trend.">
        <Shot src="/showcase/zevian-person-before.webp" alt="Earlier employee page, annotated: one overview tab, a different colour for each metric and reasons hidden behind each criterion" caption="Before"/>
        <Shot src="/showcase/zevian-person-after.webp" alt="Rebuilt employee page, annotated: dedicated tabs, one shared colour and a table of six periods" caption="After"/>
      </Choice>
    </Section>
    <Section id="build" title="I directed the build with AI" lead="I kept the interface rough on purpose, so it stayed cheap to change.">
      <Notes items={[
        ['1. Model the behaviour', 'I defined what managers decide, how proof affects a score and where a person stays in control.'],
        ['2. Structure the data', 'I turned those rules into SQL and set up the tables in Supabase.'],
        ['3. Build and correct', 'Claude Code and Codex wrote most of the code. I tested the output and corrected the logic.'],
      ]}/>
      <Technical><Tech items={[
        ['Data', 'SQL on Supabase, with three access levels. Each organisation sees only its own rows.'],
        ['API keys', 'Resend for invitation emails and Gemini for scoring.'],
        ['Build', 'Next.js and React, built with Claude Code and Codex.'],
        ['AI output', 'The first prompt answered “Fine.” I rewrote it to explain each gap in two or three sentences.'],
      ]}/></Technical>
    </Section>
    <Section id="failed" title="Three interviews showed what to cut" lead="I demoed Score to a head of sales, an outbound agency owner and a startup founder.">
      <RoundMap index={0}/>
    </Section>
    <NextVersion id="investigate" text="Next, I designed version 2"/>
  </Page>;
}
