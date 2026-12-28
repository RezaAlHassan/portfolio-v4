import React from 'react';
import { FeatureLines, ProcessMap } from './ZevianMaps';
import { Choice, Diagram, Intro, NextVersion, Page, Pair, Section, Shot, Tech, Technical, VersionNav } from './ZevianParts';

const nav = [
  { href: '#discovery', label: 'Discovery' },
  { href: '#features', label: 'Features' },
  { href: '#first', label: 'First idea' },
  { href: '#flow', label: 'User flow' },
  { href: '#structure', label: 'Structure' },
  { href: '#decisions', label: 'AI decisions' },
  { href: '#message', label: 'Positioning' },
  { href: '#results', label: 'Results' },
];

export default function ZevianAsk() {
  return <Page nav={nav}>
    <VersionNav current="ask"/>
    <Intro title="Version 3: answer managers’ questions with sources" version="ask"
      media={<Shot src="/showcase/zevian-ask-editor-crop.webp" alt="Zevian version 3 editor with a question box and four suggested questions about a team"/>}
      facts={[['Focus', 'Discovery to product'], ['Time', 'Dec 2026 to present'], ['Build', 'Vibe coded in React'], ['Status', 'Live demo, sample data']]}>
      A manager asks about the team in plain language.
    </Intro>
    <Section id="discovery" title="Five interviews turned my assumptions into version 3" lead="My method was iterative concept testing.">
      <ProcessMap/>
    </Section>
    <Section id="features" title="I cut four features and carried six into version 3" lead="Each line is a feature. A cross marks where I cut it.">
      <FeatureLines/>
    </Section>
    <Section id="first" title="Version 3 began as a small feature in version 1" lead="It was called Ask AI. I rebuilt the idea as its own product.">
      <Pair images={[
        ['/showcase/zevian-ask-first-empty.webp', 'First Ask AI screen with a question box and four suggested questions', 'It suggested questions it could answer.'],
        ['/showcase/zevian-ask-first-reading.webp', 'First Ask AI screen reading reports after a question', 'It showed the search step.'],
      ]}/>
      <Choice skill="AI scope" title="Ask AI stayed inside the reports"
        image="/showcase/zevian-ask-first-annotated.webp" alt="Annotated first Ask AI answer with the people and date filter, the answer and the reports behind it"
        problem="A call centre manager pasted team numbers into ChatGPT. The answer was confident and sometimes wrong."
        decision="It read only the chosen people and weeks, and named the reports it used."
        why="A general AI answers anything. A limited one can show where each answer came from."
        tradeOff="It could not see calls, emails or meetings."/>
    </Section>
    <Section id="flow" title="Every question ends in evidence or a clear stop">
      <Diagram name="ask-user-flow" note="Mapped from the live demo." alt="Version 3 user flow. The manager chooses people and weeks and asks a question. Zevian searches the chosen tools. If the records do not cover it, Zevian stops and suggests other questions. If they do, it writes an answer. An answer without a real source is discarded. The manager reads the answer, opens the call, email or meeting, then asks again or finishes."/>
    </Section>
    <Section id="structure" title="Four pages, with the question first" lead="The Ask page opens by default. The other pages support the answer.">
      <Diagram name="ask-structure" alt="Zevian version 3 structure. Ask page: question box, people and weeks, answer, sources. Digest: what changed, who needs attention, what is stuck. Activity: calls and emails, meetings, profile, strengths. Tools: HubSpot, Gmail, Google Calendar."/>
    </Section>
    <Section id="decisions" title="I decided when AI should answer and when it should stop">
      <Choice skill="AI trust" title="Every answer links to its source"
        image="/showcase/zevian-ask-answer.webp" alt="Zevian version 3 answering a question about a wrong refund period, with the source call record open below"
        problem="A wrong answer can lead to a wrong decision about a person."
        decision="The call, email or meeting opens under the answer."
        why="The manager can check the claim without leaving the page."
        tradeOff="Answers without a source are not shown."/>
      <Choice skill="Failure states" title="Zevian stops when it has no evidence"
        image="/showcase/zevian-ask-declined.webp" alt="Zevian version 3 declines a salary question because the connected tools hold nothing on it"
        problem="AI chats often answer without evidence."
        decision="Zevian says it found nothing and suggests other questions."
        why="A refusal is safer than a guess about a person."
        tradeOff="More questions go unanswered."/>
      <Choice skill="Product scope" title="It fits the tools teams already have"
        image="/showcase/zevian-ask-tools.webp" alt="Connected tools: HubSpot, Gmail and Google Calendar, each with a switch"
        problem="Managers did not want another place to enter data."
        decision="Version 3 is designed around HubSpot, Gmail and Google Calendar. The demo uses sample connections."
        tradeOff="Answers depend on what those tools record."/>
      <Choice skill="Notification design" title="A Monday email shows the week’s changes"
        image="/showcase/zevian-ask-digest.webp" alt="Monday digest with calls closed, close rate, missed call backs and changes for two people"
        problem="Managers did not need another dashboard."
        decision="The email shows what changed and who needs attention."
        why="It reaches managers without a login. The demo shows the design and sends nothing."
        tradeOff="There is less to browse."/>
      <Choice skill="Responsible AI" title="Profiles describe strengths without a score"
        image="/showcase/zevian-ask-profile.webp" alt="Profile of a sample agent with strengths, each linked to the records behind it"
        problem="Version 1 reduced a person to a number."
        decision="A profile lists up to three strengths, each backed by two records."
        why="Records that disagree can remove a strength."
        tradeOff="Managers cannot rank people."/>
      <Technical>
        <Tech items={[['Search', 'Keyword and meaning search run together. Weak matches are cut.'], ['Numbers', 'Call totals and rates are calculated in code, never guessed by the AI.'], ['Build', 'Cloudflare Workers AI, with no database or email.']]}/>
      </Technical>
    </Section>
    <Section id="message" title="I tested six value propositions" lead="I refined the wording as I sent 400 outreach messages.">
      <Shot src="/showcase/zevian-landing.webp" alt="Zevian landing page with the headline Know where your company needs you above a question box" caption="The landing page leads with the manager’s question."/>
    </Section>
    <Section id="results" title="One manager found it really helpful, even with a 4 person team"/>
    <NextVersion id="score" text="See where it started"/>
  </Page>;
}
