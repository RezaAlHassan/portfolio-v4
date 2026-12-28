import React from 'react';
import { FeatureLines, ProcessMap } from './ZevianMaps';
import { Decision, Intro, NextVersion, Page, Pair, Section, Shot, SiteMap, Tech, Technical, UserFlow, VersionNav } from './ZevianParts';

const nav = [
  { href: '#discovery', label: 'Discovery' },
  { href: '#features', label: 'Features' },
  { href: '#first', label: 'First Ask' },
  { href: '#flow', label: 'User flow' },
  { href: '#structure', label: 'Structure' },
  { href: '#decisions', label: 'AI decisions' },
  { href: '#message', label: 'Positioning' },
  { href: '#results', label: 'Results' },
];

const answerSteps = [
  ['Limit the search', 'Only the chosen people, dates and tools are read.'],
  ['Count in code', 'Call totals and rates are calculated, never guessed by the AI.'],
  ['Check coverage', 'If the records do not cover the question, Ask stops here.'],
  ['Find the records', 'Keyword and meaning search run together. Weak matches are cut.'],
  ['Answer with sources', 'An answer with a missing or invented source is thrown away.'],
];

export default function ZevianAsk() {
  return <Page nav={nav}>
    <VersionNav current="ask"/>
    <Intro title="Ask: answer managers’ questions with sources" name="Ask" url="https://zevian-ask.rezahasan1198.workers.dev/#ask"
      facts={[['Focus', 'Discovery to product'], ['Time', 'Dec 2026'], ['Build', 'Vibe coded in React'], ['Status', 'Live demo, sample data']]}>
      Version 3 came last, after I iterated versions 1 and 2. A manager asks about the team in plain language, and Ask links each answer to its source.
    </Intro>
    <Shot src="/showcase/zevian-ask-editor-crop.webp" alt="Zevian Ask editor with a question box and four suggested questions about a team"/>
    <Section id="discovery" title="Five interviews turned my assumptions into Ask" lead="I used iterative concept testing. I designed and iterated version 1, then version 2, and finally designed version 3.">
      <ProcessMap/>
    </Section>
    <Section id="features" title="I cut the AI score because it hid the real data" lead="Each line is a feature. A cross marks where I cut it.">
      <FeatureLines/>
    </Section>
    <Section id="first" title="The first Ask was a small feature inside Score" lead="It answered from weekly reports only. It was liked in interviews, so I kept the idea and rebuilt it after both rounds.">
      <Pair images={[
        ['/showcase/zevian-ask-first-empty.webp', 'First Ask screen with a question box and four suggested questions', 'It suggested questions it could answer.'],
        ['/showcase/zevian-ask-first-reading.webp', 'First Ask screen reading reports after a question', 'It showed the search step.'],
      ]}/>
      <Decision skill="AI scope" title="The first version stayed inside the reports"
        image="/showcase/zevian-ask-first-annotated.webp" alt="Annotated first Ask answer with the people and date filter, the answer and the reports behind it"
        problem="A call centre manager pasted team numbers into ChatGPT. The answer was confident and sometimes wrong."
        decision="Ask read only the chosen people and weeks, and named the reports it used."
        why="A general AI answers anything. A limited one can show where each answer came from."
        tradeOff="Reports are biased, so the answers were too. Ask now reads calls, emails and meetings."/>
    </Section>
    <Section id="flow" title="Every question ends in evidence or a clear stop">
      <UserFlow note="Mapped from the live demo." lanes={[
        { actor: 'Manager', steps: [
          { name: 'Choose the scope', text: 'People and weeks.' },
          { name: 'Ask a question', text: 'Typed or picked from suggestions.' },
        ] },
        { actor: 'Ask', steps: [
          { name: 'Search the tools', text: 'Only the ones switched on.' },
          { name: 'Do the records cover it?', paths: [['Yes', 'Write an answer from them.'], ['No', 'Stop and suggest other questions.']] },
          { name: 'Check the sources', text: 'An answer without a real source is discarded.' },
        ] },
        { actor: 'Manager', steps: [
          { name: 'Read the answer', text: 'The steps stay visible above it.' },
          { name: 'Open the source', text: 'The call, email or meeting.' },
          { name: 'Ask again', text: 'Or open the person’s profile.' },
        ] },
      ]}/>
    </Section>
    <Section id="structure" title="Four pages, with the question first" lead="Ask opens by default. The other pages support the answer.">
      <SiteMap root="Zevian Ask" note="Mapped from the live demo." areas={[
        { name: 'Ask', text: 'Get an answer', items: ['Question box', 'People and weeks', 'Answer', 'Sources'] },
        { name: 'Digest', text: 'See the week', items: ['What changed', 'Who needs attention', 'What is stuck'] },
        { name: 'Activity', text: 'Look at a person', items: ['Calls, emails, meetings', 'Profile', 'Strengths'] },
        { name: 'Tools', text: 'Control the data', items: ['HubSpot', 'Gmail', 'Google Calendar'] },
      ]}/>
    </Section>
    <Section id="decisions" title="I decided when AI should answer and when it should stop">
      <Decision skill="AI trust" title="Every answer links to its source"
        image="/showcase/zevian-ask-answer.webp" alt="Zevian Ask answering a question about a wrong refund period, with the source call record open below"
        problem="A wrong answer can lead to a wrong decision about a person."
        decision="The call, email or meeting opens under the answer."
        why="Managers told me they do not trust AI. The source lets them check it."
        tradeOff="Answers without a source are not shown."/>
      <Decision skill="Failure states" title="Ask stops when it has no evidence"
        image="/showcase/zevian-ask-declined.webp" alt="Zevian Ask declines a salary question because the connected tools hold nothing on it"
        problem="AI chats often answer without evidence."
        decision="Ask says it found nothing and suggests other questions."
        why="A refusal is safer than a guess about a person."
        tradeOff="More questions go unanswered."/>
      <Decision skill="Product scope" title="Ask fits the tools teams already have"
        image="/showcase/zevian-ask-tools.webp" alt="Connected tools: HubSpot, Gmail and Google Calendar, each with a switch"
        problem="Managers did not want another place to enter data."
        decision="Ask is designed around HubSpot, Gmail and Google Calendar. The demo uses sample connections."
        why="Interviewees asked for integrations in both rounds."
        tradeOff="Answers depend on what those tools record."/>
      <Decision skill="Notification design" title="A Monday email shows the week’s changes"
        image="/showcase/zevian-ask-digest.webp" alt="Monday digest with calls closed, close rate, missed call backs and changes for two people"
        problem="Managers did not need another dashboard."
        decision="The email shows what changed and who needs attention."
        why="It reaches managers without a login. The demo shows the design and sends nothing."
        tradeOff="There is less to browse."/>
      <Decision skill="Responsible AI" title="Profiles describe strengths without a score"
        image="/showcase/zevian-ask-profile.webp" alt="Profile of a sample agent with strengths, each linked to the records behind it"
        problem="Version 1 reduced a person to a number."
        decision="A profile lists up to three strengths, each backed by two records."
        why="Records that disagree can remove a strength."
        tradeOff="Managers cannot rank people."/>
      <Technical>
        <h3>How each answer is checked</h3>
        <ol className="zevian-steps">{answerSteps.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}</ol>
        <Tech items={[['Build', 'React and Cloudflare Workers AI, built with AI agents.'], ['Data', 'Invented sample data. No database or email.']]}/>
      </Technical>
    </Section>
    <Section id="message" title="Replies rose from 0.3% to 6% as I refined the message" lead="I tested six value propositions across 400 outreach messages.">
      <Shot src="/showcase/zevian-landing.webp" alt="Zevian landing page with the headline Know where your company needs you above a question box" caption="The landing page leads with the manager’s question."/>
    </Section>
    <Section id="results" title="All three managers who used Ask liked it"
      lead="One said it is really helpful even with a 4 person team. Next, I will build the most requested connections from the early access form, then launch."/>
    <NextVersion id="score" text="Go back to where it started"/>
  </Page>;
}
