import React from 'react';
import { RoundMap } from './ZevianMaps';
import { Annotated, Choice, Clip, Frame, Intro, NextVersion, Notes, Page, Section, Shot, SiteMap, Tech, Technical, UserFlow, VersionNav } from './ZevianParts';

const nav = [
  { href: '#findings', label: 'Interview findings' },
  { href: '#flow', label: 'User flow' },
  { href: '#structure', label: 'Structure' },
  { href: '#rounds', label: 'Design rounds' },
  { href: '#decisions', label: 'Decisions' },
  { href: '#states', label: 'States and rules' },
  { href: '#system', label: 'Design system' },
  { href: '#learned', label: 'What I learned' },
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
  { name: 'Final', src: 'round-4', ratio: '1500/1011', mark: [3.5, 55, 93.5, 26.5], title: 'Show where the change happened',
    alt: 'Final finding: replies stayed at 200 while meetings fell from 40 to 24, shown as two pairs of bars',
    heard: 'Alerts are not enough. Find the cause.', changed: 'Bars show the step where results dropped.' },
];

const wording = [
  ['Positive replies are no longer converting into meetings', 'People still reply with interest, but fewer book a meeting'],
  ['Review stalled enterprise prospects and determine whether approval-related delays have increased.', 'Look at the large companies that replied but did not book a meeting. Check if more of them are now waiting for approval.'],
];

const setup = [
  ['Round 1', [['Upload a sheet', true], ['Match employees', true], ['Review findings'], ['Save decisions']]],
  ['Final', [['Zevian reads the CRM and emails'], ['Review findings'], ['Decide and follow up']]],
];

export default function ZevianInvestigate() {
  return <Page nav={nav} tone="investigate">
    <VersionNav current="investigate"/>
    <Intro title="Investigate: show managers what changed and why" name="Investigate" url="https://zevian-v3.netlify.app/"
      media={<Clip src="/zevian/investigate/demo.mp4" poster={image('demo-poster')} label="A manager opens a finding, checks the evidence and marks it reviewed"/>}
      facts={[['Focus', 'Craft and design decisions'], ['Time', 'Sep to Nov 2026'], ['Tools', 'Figma, Figma MCP, Claude Code, Codex'], ['Status', 'Interactive prototype, sample data']]}>
      Managers could see a drop in results. They could not see where it started or what to do next. I designed one finding that answers both.
    </Intro>
    <Section id="findings" title="Two interviews set the direction" lead="I demoed the Figma prototype to a growth partnerships manager and a sales team lead. Each finding added or cut a feature.">
      <RoundMap index={1}/>
    </Section>
    <Section id="flow" title="The manager starts at the finding" lead="Zevian does the comparison first. The manager reads the evidence, adds context and decides.">
      <UserFlow note="Mapped from the finished prototype. Connected tools are designed, and the prototype runs on sample data." lanes={[
        { actor: 'Zevian', steps: [
          { name: 'Read the results', text: 'Weekly numbers and outreach activity.' },
          { name: 'Compare', text: 'Each rep against their own past weeks.' },
          { name: 'Create a finding', text: 'What changed, with possible causes.' },
        ] },
        { actor: 'Manager', steps: [
          { name: 'Open a finding', text: 'New findings are shaded.' },
          { name: 'Check the evidence', text: 'Stage, audience and replies.' },
          { name: 'Is the cause clear?', paths: [['Yes', 'Mark it reviewed.'], ['No', 'Add context or ask the employee.'], ['Not relevant', 'Dismiss it.']] },
          { name: 'Decide', text: 'The decision is saved with the finding.' },
        ] },
        { actor: 'Employee', steps: [
          { name: 'Get a request', text: 'Only when the manager asks.' },
          { name: 'Explain the change', text: 'The answer appears beside the evidence.' },
        ] },
      ]}/>
    </Section>
    <Section id="structure" title="Each level answers one question" lead="The list shows what needs attention. The finding explains it. Everything else opens on request, so the manager never leaves the page.">
      <SiteMap root="Weekly review" note="Mapped from the finished prototype." areas={[
        { name: '1. Findings list', text: 'What needs attention?', items: ['What changed', 'Next step', 'Last update'] },
        { name: '2. Finding', text: 'What happened, and why?', items: ['Numbers', 'Evidence', 'Possible cause', 'Suggestion'] },
        { name: '3. On request', text: 'What else do I need?', items: ['Manager and employee context', 'Source records', 'Decision'] },
      ]}/>
      <Annotated src={image('finding')} ratio="1500/1818" alt="A Zevian finding: a plain title, three numbers, a chart, a possible cause with its confidence and one suggestion"
        title="The finding follows the order managers think in"
        notes={[
          [9, 'What happened?', 'One plain sentence, the impact and the dates.'],
          [21, 'How big is it?', 'Three numbers, each beside its past value.'],
          [38, 'Where did it happen?', 'Tabs for the stage, the audience and the replies.'],
          [67, 'How sure is Zevian?', 'Confidence comes before the possible cause.'],
          [85, 'What now?', 'One suggestion, then the manager’s choice.'],
        ]}/>
    </Section>
    <Section id="rounds" title="Four rounds separated the change from its cause" lead="Each round answered something I heard in an interview. The outline marks what is new.">
      <ol className="zevian-rounds">{rounds.map(({ name, src, ratio, mark, title, alt, heard, changed }) => <li key={name}>
        <Frame src={image(src)} ratio={ratio} alt={alt} mark={mark}/>
        <p className="zevian-skill">{name}</p>
        <h3>{title}</h3>
        <dl><div><dt>Heard</dt><dd>{heard}</dd></div><div><dt>Changed</dt><dd>{changed}</dd></div></dl>
      </li>)}</ol>
    </Section>
    <Section id="decisions" title="Six decisions shaped the interface">
      <Choice skill="Visual hierarchy" title="The drop is visible before any text" problem="Round 3 explained the change in sentences. Managers had to read all of it to find the drop."
        decision="Numbers and bars come first. Grey is before and blue is now." tradeOff="Tabs hide two of the three views.">
        <Frame src={image('where')} ratio="1500/665" alt="Funnel Stage tab: replies stayed at 200 while meetings fell from 40 to 24" caption="Where: replies held, meetings fell."/>
        <div className="zevian-pair">
          <Frame src={image('who')} ratio="1500/516" alt="Audience tab: enterprise fell from 25% to 10%, small business moved from 15% to 14%" caption="Who: the drop is in large companies."/>
          <Frame src={image('replies')} ratio="1500/516" alt="Responses tab: two prospects mention security and operations approval" caption="Why: two replies mention approvals."/>
        </div>
      </Choice>
      <Choice skill="Interface writing" title="Findings read like a colleague wrote them" problem="The first wording used sales terms and long sentences."
        decision="I rewrote each finding in plain words and turned each suggestion into a task." tradeOff="Plain sentences take more space.">
        <ul className="zevian-wording">{wording.map(([before, after]) => <li key={after}>
          <p><span>Before</span>{before}</p><p><span>After</span>{after}</p>
        </li>)}</ul>
      </Choice>
      <Choice skill="AI trust" title="Confidence sits beside the claim" problem="A possible cause can read like a fact."
        decision="A label shows how sure Zevian is. The line below says what is missing." tradeOff="Some findings end without a clear cause.">
        <div className="zevian-pair">
          <Frame src={image('confidence-medium')} ratio="1500/400" mark={[1.2, 4, 97.6, 33]} alt="Medium confidence: several replies mention approvals, but this is not confirmed" caption="Medium: some evidence, not confirmed."/>
          <Frame src={image('confidence-low')} ratio="1500/400" mark={[1.2, 4, 97.6, 33]} alt="Low confidence: the new campaign does worse, but the data does not show why" caption="Low: the change is real, the cause is unknown."/>
        </div>
      </Choice>
      <Choice skill="Interaction states" title="The drawer opens short and grows on request" problem="A finding can hold several causes, emails and notes."
        decision="Causes, context and records open separately and stay as the manager left them." tradeOff="Some evidence stays closed until the manager opens it.">
        <div className="zevian-states">
          <Frame src={image('drawer-closed')} ratio="1350/1320" alt="Closed drawer: the change, the cause, what to compare next and two decision buttons" caption="Closed: the short version."/>
          <Frame src={image('drawer-causes')} ratio="1350/1320" alt="Causes open: two dated source emails sit under an unconfirmed cause" caption="Causes open: the emails behind them."/>
          <Frame src={image('drawer-context')} ratio="1350/602" alt="Context open: one note from the employee, one from the manager and a sent request" caption="Context open: notes from both sides."/>
          <Frame src={image('drawer-records')} ratio="1350/602" alt="Records open: meetings, connect rate and call volume for three periods, below the decision buttons" caption="Records open: the numbers for three periods."/>
        </div>
      </Choice>
      <Choice skill="Flow design" title="I cut two setup steps because teams wanted integrations" problem="Managers had to upload a sheet and match employees before they saw any value."
        decision="I removed both steps from the main flow and designed for connected tools." tradeOff="The design depends on what teams record in those tools.">
        <div className="zevian-setup">{setup.map(([name, steps]) => <div key={name}>
          <p>{name}</p>
          <ol>{steps.map(([step, cut]) => <li key={step}>{cut ? <del>{step}</del> : step}</li>)}</ol>
        </div>)}</div>
      </Choice>
      <Choice skill="Edge cases" title="Managers confirm only unclear matches" side problem="Two people can share a name in uploaded data."
        decision="Clear matches are automatic. The manager confirms the rest or skips them." tradeOff="Skipped rows stay out of the findings.">
        <Frame src={image('match')} ratio="1434/576" alt="Zevian asks which person J Rahman should be linked to, with two possible matches and a skip option"/>
      </Choice>
    </Section>
    <Section id="states" title="I wrote rules for the cases a mockup hides" lead="These rules guided the prototype and the backend plan.">
      <div className="zevian-rules">
        <Frame src={image('mobile')} ratio="1170/2400" alt="The same finding on a phone, using the full width of the screen" caption="On a phone, the drawer fills the screen."/>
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
      </div>
    </Section>
    <Section id="system" title="One design system keeps every finding consistent" lead="I structured it in a three day sprint, then used it for every screen.">
      <Shot src="/showcase/zevian-tokens.webp" alt="Zevian primitive colour tokens above the semantic background, text and border tokens that use them" caption="39 base colours feed 66 named roles, such as confidence and evidence."/>
      <Shot src="/showcase/zevian-components.webp" alt="Zevian buttons in four states and several sizes, badges in five tones and text links in their states" caption="Buttons cover four states. Badges use five tones."/>
      <Technical><Tech items={[
        ['Figma MCP', 'Gave Claude Code and Codex my tokens, components and screens.'],
        ['References', 'Notion for the drawer, Attio for the rows.'],
        ['Prototype', 'Front end only, on sample data.'],
      ]}/></Technical>
    </Section>
    <Section id="learned" title="Alerts were not enough" lead="The sales team lead already had the numbers in a CRM and wanted the cause. I stopped building alerts and combined both versions into Ask."/>
    <NextVersion id="ask" text="See how the interviews became a product"/>
  </Page>;
}
