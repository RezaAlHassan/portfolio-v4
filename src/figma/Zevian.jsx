// Overview: the short story and a choice of three version pages.
import React, { useEffect } from 'react';
import { CaseReflection } from '../CaseOutcome';
import { NextProject } from '../PortfolioShared';
import { Intro, Page, Section, versions } from './ZevianParts';

const nav = [
  { href: '#problem', label: 'Problem' },
  { href: '#versions', label: 'Choose a version' },
  { href: '#story', label: 'How it changed' },
  { href: '#results', label: 'Results' },
  { href: '#reflection', label: 'Reflection' },
];

const story = [
  ['1. Score', 'I assumed AI could score weekly reports. I demoed it in three interviews, then iterated it.', 'Self reports are biased, and a score hides the real data.'],
  ['2. Investigate', 'Next, I replaced the score with findings that show what changed. I demoed it in two interviews, then iterated it.', 'Managers want the cause and more business context.'],
  ['3. Ask', 'Last, I designed one question box from what versions 1 and 2 taught me.', 'Three managers used it and all three liked it.'],
];

const results = [
  ['5', 'interviews across Score and Investigate'],
  ['3', 'versions, designed one after the other'],
  ['3 of 3', 'managers who used Ask liked it'],
  ['0.3% to 6%', 'outreach reply rate over 400 messages'],
];

export default function Zevian() {
  // Earlier links used #score, #investigate and #ask on this page.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (versions.some(version => version.id === id)) window.location.replace(`/zevian/${id}`);
  }, []);
  return <Page nav={nav}>
    <Intro title="Helping managers understand their team without another dashboard"
      facts={[['Role', 'Product Designer'], ['Time', '8 months, across 2026'], ['Scope', 'Research, design, AI workflow, prototypes'], ['Project', 'Independent project']]}>
      I designed Zevian one version at a time. I iterated version 1, then designed version 2, and finally version 3.
    </Intro>
    <Section id="problem" title="Managers find out too late why results changed"
      lead="CRMs show deals moving. HR tools run reviews twice a year. Managers judged the weeks in between from memory, and employees got vague feedback."/>
    <Section id="versions" title="What do you want to see?" lead="The versions are in the order I designed them. For design craft, start with version 2.">
      <ul className="zevian-choices">{versions.map(({ id, name, number, label, tag, start, date, text, inside, image, alt }) => <li key={id}>
        <a href={`/zevian/${id}`}>
          <img src={image} alt={alt} width="1600" height="1000"/>
          <span className="zevian-choice-copy">
            <span className="zevian-choice-label">{label}</span>
            <strong>{number}. {name}</strong>
            <span>{text}</span>
            <span className="zevian-choice-list">{inside.map(item => <span key={item}>{item}</span>)}</span>
            <span className="zevian-choice-meta">{[date, tag, start && 'Start here'].filter(Boolean).join(' · ')}</span>
            <span className="zevian-open">See {name} <span aria-hidden="true">→</span></span>
          </span>
        </a>
      </li>)}</ul>
    </Section>
    <Section id="story" title="Each version taught me what to build next">
      <ol className="zevian-story">{story.map(([name, idea, learned]) => <li key={name}>
        <h3>{name}</h3>
        <dl><div><dt>What I built</dt><dd>{idea}</dd></div><div><dt>What I learned</dt><dd>{learned}</dd></div></dl>
      </li>)}</ol>
    </Section>
    <Section id="results" title="All three managers who used Ask liked it"
      lead="One of them said it is really helpful even with a 4 person team.">
      <dl className="zevian-results">{results.map(([value, text]) => <div key={text}><dt>{value}</dt><dd>{text}</dd></div>)}</dl>
      <p className="zevian-note">All demos use sample data. Zevian has no paying customers.</p>
      <p className="zevian-links">
        <a className="zevian-open" href="https://zevian.co/" target="_blank" rel="noreferrer">zevian.co landing page <span aria-hidden="true">↗</span></a>
        <a className="zevian-open" href="https://zevian-ask.rezahasan1198.workers.dev/#ask" target="_blank" rel="noreferrer">Ask demo <span aria-hidden="true">↗</span></a>
        <a className="zevian-open" href="https://zevian-v3.netlify.app/" target="_blank" rel="noreferrer">Investigate prototype <span aria-hidden="true">↗</span></a>
        <a className="zevian-open" href="https://demo.zevian.co/dashboard" target="_blank" rel="noreferrer">Score demo <span aria-hidden="true">↗</span></a>
      </p>
    </Section>
    <Section id="reflection" title="Next time I would demo before I polish"><CaseReflection project="zevian"/></Section>
    <NextProject name="Orderific" href="/orderific"/>
  </Page>;
}
