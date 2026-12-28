import React from 'react';
import { Annotated, Choice, Clip, Diagram, Frame, Intro, NextVersion, Notes, Page, Section, Shot, Tech, Technical, VersionNav } from './ZevianParts';

const nav = [
  { href: '#rounds', label: 'Interviews and rounds' },
  { href: '#flow', label: 'User flow' },
  { href: '#structure', label: 'Structure' },
  { href: '#finding', label: 'The finding' },
  { href: '#decisions', label: 'Decisions' },
  { href: '#states', label: 'States and rules' },
  { href: '#system', label: 'Design system' },
];

const image = name => `/zevian/investigate/${name}.webp`;

// `mark` outlines what is new in the round: left, top, width and height in percent.
const rounds = [
  { name: 'Round 1', src: 'round-1', ratio: '673/454', mark: [3, 61, 37.5, 38.5], title: 'Compare with normal',
    alt: 'Round 1 finding: meetings are 22% below the rep’s own four week baseline, with a small table of supporting signals',
    heard: 'The first signal is a change from normal.', changed: 'Each finding uses the rep’s own baseline.' },
  { name: 'Round 2', src: 'round-2', ratio: '660/446', mark: [3.3, 21.4, 93, 49.4], title: 'Add what the data cannot show',
    alt: 'Round 2 finding: one note from the employee and one from the manager sit inside the finding',
    heard: 'After a drop, talk to the rep.', changed: 'Employees and managers can add context.' },
  { name: 'Round 3', src: 'round-3', ratio: '681/460', mark: [3, 16.5, 93.5, 18.3], title: 'Say when a cause is unconfirmed',
    alt: 'Round 3 finding: the cause is marked as unconfirmed, with two dated emails below it as evidence',
    heard: 'Managers do not trust AI.', changed: 'The cause states its doubt and shows its records.' },
  { name: 'Final', src: 'round-4', ratio: '1500/1011', mark: [3.5, 42, 93.5, 39.5], title: 'Split the drop the way managers do',
    alt: 'Final finding: replies stayed at 200 while meetings fell from 40 to 24, shown as two pairs of bars under three tabs: Funnel Stage, Audience and Responses',
    heard: 'The sales team lead had the numbers in a CRM and wanted the cause. The growth partnerships manager looks for it in three places: sequencing, audience (ICP) and messages.',
    changed: 'Three tabs follow that split: Funnel Stage, Audience and Responses. In the bars, grey is before and blue is now.' },
];

export default function ZevianInvestigate() {
  return <Page nav={nav}>
    <VersionNav current="investigate"/>
    <Intro title="Version 2: show managers what changed and why" version="investigate"
      media={<Clip src="/zevian/investigate/demo.mp4" poster={image('demo-poster')} label="A manager opens a finding, checks the evidence and marks it reviewed"/>}
      facts={[['Focus', 'Craft and design decisions'], ['Time', 'Sep to Nov 2026'], ['Tools', 'Figma, Figma MCP, Claude Code, Codex'], ['Status', 'Interactive prototype, sample data']]}>
      It shows where a drop started and what to do next.
    </Intro>
    <Section id="rounds" title="Interviews shaped each design round" lead="I demoed the Figma prototype to a growth partnerships manager and a sales team lead. The outline marks what is new.">
      <ol className="zevian-rounds">{rounds.map(({ name, src, ratio, mark, title, alt, heard, changed }) => <li key={name}>
        <div>
          <p className="zevian-skill">{name}</p>
          <h3>{title}</h3>
          <dl><div><dt>Heard</dt><dd>{heard}</dd></div><div><dt>Changed</dt><dd>{changed}</dd></div></dl>
        </div>
        <Frame src={image(src)} ratio={ratio} alt={alt} mark={mark}/>
      </li>)}</ol>
    </Section>
    <Section id="flow" title="The manager starts at the finding" lead="Zevian does the comparison first.">
      <Diagram name="investigate-user-flow" note="Mapped from the finished prototype. Connected tools are designed only." alt="Version 2 user flow. Zevian compares weekly numbers and outreach with past weeks. With enough history it creates a finding. The manager opens it and checks the evidence. A clear cause is marked reviewed and the decision is saved. An irrelevant finding is dismissed. An unclear cause needs context from the manager or the employee, then the manager checks again."/>
    </Section>
    <Section id="structure" title="Each level answers one question" lead="The manager never leaves the page.">
      <Diagram name="investigate-structure" alt="Version 2 structure. The weekly review has three levels. Findings list: what changed, next step, last update. Finding: numbers, evidence, possible cause, suggestion. On request: added context, source records, decision."/>
    </Section>
    <Section id="finding" title="The finding follows the order managers think in">
      <Annotated src={image('finding')} ratio="1500/1818" alt="A Zevian finding: a plain title, three numbers, a chart, a possible cause with its confidence and one suggestion"
        notes={[
          [8, 'What happened?', 'One plain sentence, the impact and the dates.'],
          [22, 'How big is it?', 'Three numbers, each beside its past value.'],
          [38, 'Where did it happen?', 'Tabs for the stage, the audience and the replies.'],
          [67, 'What might explain it?', 'A possible cause and what is not confirmed. This screen still has the confidence label I removed later.'],
          [85, 'What now?', 'One suggestion, then the manager’s choice.'],
        ]}/>
    </Section>
    <Section id="decisions" title="Five decisions shaped the interface">
      <Choice skill="Interface writing" title="Findings read like a colleague wrote them" problem="The first wording used sales terms and long sentences."
        decision="I rewrote each finding in plain words and turned each suggestion into a task." tradeOff="Plain sentences take more space.">
        <div className="zevian-wording">
          <p><span>Before</span>Positive replies are no longer converting into meetings</p>
          <p><span>After</span>People still reply with interest, but fewer book a meeting</p>
        </div>
      </Choice>
      <Choice skill="AI trust" title="I tried a confidence level, then removed it" problem="A possible cause can read like a fact."
        decision="Round 1 gave the finding a confidence level. By round 3, the cause says in words what is not confirmed."
        why="I had not settled what makes confidence high. I was weighing two signals: clear evidence in one part of the problem, or the same evidence across several weeks."
        tradeOff="Managers read a sentence where a label would be quicker.">
        <Frame src={image('confidence-round-1')} ratio="1960/560" mark={[3.3, 76, 53, 13.5]} alt="Round 1 finding header with the line: low confidence, employee context requested" caption="Round 1: a confidence level."/>
        <Frame src={image('confidence-round-3')} ratio="1960/560" mark={[3.3, 41.5, 92, 39.5]} alt="Round 3 finding: the cause says its impact on meetings booked is unconfirmed, with no confidence level" caption="Round 3: the doubt in words."/>
      </Choice>
      <Choice skill="Interaction states" title="The drawer opens short and grows on request" problem="A finding can hold several causes, emails and notes."
        decision="Causes, context and records open separately and stay as the manager left them." tradeOff="Some evidence stays closed until the manager opens it.">
        <div className="zevian-states">
          <Frame src={image('drawer-closed')} ratio="1350/1320" alt="Closed drawer: the change, the cause, what to compare next and two decision buttons" caption="Closed: the short version."/>
          <Frame src={image('drawer-causes')} ratio="1350/1320" alt="Causes open: two dated source emails sit under an unconfirmed cause" caption="Causes open: the emails behind them."/>
        </div>
      </Choice>
      <Choice skill="Flow design" title="I cut two setup steps because teams wanted integrations" problem="Managers had to upload a sheet and match employees before they saw any value."
        decision="I removed both steps from the main flow and designed for connected tools." tradeOff="The design depends on what teams record in those tools.">
        <Diagram name="investigate-setup-flow" alt="Setup flow before and after. Round 1: upload a sheet, match employees, review findings, save decisions. The first two steps are cut. Final: Zevian reads the CRM and emails, then the manager reviews findings, decides and follows up."/>
      </Choice>
      <Choice skill="Edge cases" title="Managers confirm only unclear matches" problem="Two people can share a name in uploaded data."
        decision="Clear matches are automatic. The manager confirms the rest or skips them." tradeOff="Skipped rows stay out of the findings.">
        <Frame src={image('match')} ratio="2100/842" alt="Zevian asks which person J Rahman should be linked to, with two possible matches and a skip option"/>
      </Choice>
    </Section>
    <Section id="states" title="I wrote rules for the cases a mockup hides" lead="These rules guided the prototype and the backend plan.">
      <Notes items={[
          ['Fair comparison', 'Compare the same person, the same metric and periods of equal length.'],
          ['Missing weeks', 'A missing week stays missing. It never counts as zero.'],
          ['Too little history', 'Say there is not enough history to assess the change.'],
          ['No records', 'Show “Source records unavailable” in place of an empty area.'],
          ['Unsaved note', 'Keep the draft when the manager closes the drawer.'],
          ['Request sent', 'Disable the button, so nobody sends it twice.'],
          ['Keyboard', 'Enter opens a finding. Closing returns focus to the same row.'],
          ['Motion', 'The drawer moves for 300 ms. Reduced motion turns it off.'],
        ]}/>
    </Section>
    <Section id="phone" title="The same finding fits a phone" lead="The drawer fills the screen. The order of the content stays the same.">
      <div className="zevian-phone"><Frame src={image('mobile')} ratio="1170/2322" alt="The same finding on a phone, using the full width of the screen"/></div>
    </Section>
    <Section id="system" title="One design system keeps every finding consistent" lead="I structured it in a three day sprint, then used it for every screen.">
      <Shot src="/showcase/zevian-tokens.webp" alt="Zevian primitive colour tokens above the semantic background, text and border tokens that use them" caption="39 base colours feed 66 named roles."/>
    </Section>
    <Section id="components" title="Every control covers its states">
      <Shot src="/showcase/zevian-components.webp" alt="Zevian buttons in four states and several sizes, badges in five tones and text links in their states" caption="Buttons cover four states. Badges use five tones."/>
      <Technical><Tech items={[
        ['Figma MCP', 'Gave Claude Code and Codex my tokens, components and screens.'],
        ['References', 'Notion for the drawer, Attio for the rows.'],
      ]}/></Technical>
    </Section>
    <NextVersion id="ask" text="Finally, I designed version 3"/>
  </Page>;
}
