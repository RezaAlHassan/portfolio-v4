import React from 'react';
import EvidenceSlider from '../EvidenceSlider';
import { ExpandableImage } from '../LegacyPortfolio';
import { RoundMap } from './ZevianMaps';
import { Decision, Intro, NextVersion, Notes, Page, Section, Shot, SiteMap, Tech, Technical, UserFlow, VersionNav } from './ZevianParts';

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

const rounds = [
  ['Round 1', '/corrected/zevian-overview.png', 'Round 1: a finding with its signals and a decision in one drawer', 'Compare with normal', 'Heard: the first signal is a change from normal. Each finding uses the rep’s own baseline.'],
  ['Round 2', '/showcase/zevian-round-2.webp', 'Round 2: the finding before and after employee and manager context is added', 'Add what the data cannot show', 'Heard: after a drop, talk to the rep. Employee context became an option.'],
  ['Round 3', '/showcase/zevian-round-3.webp', 'Round 3: a finding with cause, comparison, decision and source records', 'Say when a cause is unconfirmed', 'Heard: managers do not trust AI. Causes and source records sit apart.'],
  ['Final', '/showcase/zevian-final.webp', 'Final finding: replies held at 200 while meetings fell from 40 to 24', 'Show where the change happened', 'Heard: alerts are not enough. The finding shows where conversion broke.'],
];

export default function ZevianInvestigate() {
  return <Page nav={nav}>
    <VersionNav current="investigate"/>
    <Intro title="Investigate: show managers what changed and why" name="Investigate" url="https://zevian-v3.netlify.app/"
      facts={[['Focus', 'Craft and design decisions'], ['Time', 'Sep to Nov 2026'], ['Tools', 'Figma, Figma MCP, Claude Code, Codex'], ['Status', 'Interactive prototype, sample data']]}>
      Managers could see a drop in results. They could not see where it started or what to do next. I designed one finding that answers both.
    </Intro>
    <Shot src="/showcase/zevian-final.webp" alt="Final Zevian finding: replies held at 200 while meetings fell from 40 to 24" caption="The final finding. Replies held at 200 while meetings fell, so the manager knows where to look."/>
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
          { name: 'Open a finding', text: 'Sorted by priority.' },
          { name: 'Check the evidence', text: 'Source records sit one click away.' },
          { name: 'Is the cause clear?', paths: [['Yes', 'Mark it reviewed.'], ['No', 'Add context or ask the employee.'], ['Not relevant', 'Dismiss or report it.']] },
          { name: 'Decide', text: 'The decision is saved with the finding.' },
        ] },
        { actor: 'Employee', steps: [
          { name: 'Get a request', text: 'Only when the manager asks.' },
          { name: 'Explain the change', text: 'The answer appears beside the evidence.' },
        ] },
      ]}/>
    </Section>
    <Section id="structure" title="The drawer follows the order managers think in" lead="The list shows what needs attention. The drawer answers one question at a time, so managers stay on the same page.">
      <SiteMap root="Review" note="Mapped from the finished prototype." areas={[
        { name: '1. Findings list', text: 'What needs attention?', items: ['Finding', 'Employee', 'Priority', 'Action'] },
        { name: '2. What changed', text: 'Is it real?', items: ['Current value', 'Past weeks', 'Percentage change'] },
        { name: '3. Why', text: 'What could explain it?', items: ['Possible causes', 'Manager note', 'Employee context'] },
        { name: '4. Evidence', text: 'Can I trust it?', items: ['Source records', 'Dates and authors', 'Missing records'] },
        { name: '5. Decision', text: 'What now?', items: ['Mark reviewed', 'Request context', 'Dismiss'] },
      ]}/>
    </Section>
    <Section id="rounds" title="Four rounds separated the change from its cause" lead="Each round answered something I heard in an interview.">
      <div className="zevian-rounds-slider"><EvidenceSlider label="Four rounds of the Zevian finding" slideLabels={rounds.map(([name]) => name)}>
        {rounds.map(([name, src, alt, title, text]) => <figure key={name}>
          <ExpandableImage src={src} alt={alt}/>
          <figcaption><strong>{title}</strong><span>{text}</span></figcaption>
        </figure>)}
      </EvidenceSlider></div>
    </Section>
    <Section id="decisions" title="Three decisions shaped the interface">
      <Decision skill="Flow design" title="I cut two setup steps because teams wanted integrations"
        image="/showcase/zevian-setup-flow.webp" alt="Setup flow cut from four manual steps to findings that arrive on their own"
        problem="Managers had to upload a sheet and match employees before they saw any value."
        decision="I removed both steps from the main flow and designed for connected tools."
        why="Interviews asked for integrations and more business context. The first screen is now a finding."
        tradeOff="The design depends on what teams record in those tools."/>
      <Decision skill="Interaction states" title="One drawer handles missing and unfinished information"
        image="/showcase/zevian-states.webp" alt="Two states of the finding drawer: one lists several possible causes, the other shows the source messages behind one cause"
        problem="A finding can have many causes or none. Managers also leave notes unfinished."
        decision="Causes, context and records open separately in the same drawer."
        why="Managers can check one thing without losing their place."
        tradeOff="Some evidence stays closed until the manager opens it."/>
      <Decision skill="Edge cases" title="Managers confirm only unclear matches"
        image="/showcase/zevian-match.webp" alt="Zevian asks which person J Rahman should be linked to, with two possible matches and a skip option"
        problem="Two people can share a name in uploaded data."
        decision="Clear matches are automatic. The manager confirms the rest or skips them."
        why="A wrong match puts results on the wrong person."
        tradeOff="Skipped rows stay out of the findings."/>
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
