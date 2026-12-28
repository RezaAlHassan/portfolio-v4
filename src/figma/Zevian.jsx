// Overview: the short story and a choice of three version pages.
import React, { useEffect } from 'react';
import { CaseReflection } from '../CaseOutcome';
import { NextProject } from '../PortfolioShared';
import { Intro, Page, Section, versions } from './ZevianParts';

const nav = [
  { href: '#problem', label: 'Problem' },
  { href: '#versions', label: 'Choose a version' },
  { href: '#results', label: 'Results' },
  { href: '#reflection', label: 'Reflection' },
];

const results = [
  ['5', 'interviews across Score and Investigate'],
  ['3 of 3', 'managers who used Ask liked it'],
  ['0.3% to 6%', 'reply rate, as I refined the outreach message'],
];

export default function Zevian() {
  // Earlier links used #score, #investigate and #ask on this page.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (versions.some(version => version.id === id)) window.location.replace(`/zevian/${id}`);
  }, []);
  return <Page nav={nav}>
    <Intro title="Helping managers understand their team without another dashboard"
      facts={[['Role', 'Product Designer'], ['Time', 'Feb 2026 to present'], ['Scope', 'Research, design, AI workflow, prototypes'], ['Project', 'My product/startup']]}>
      Zevian is my own project and product. I chose speed over polish. I designed it one version at a time: I iterated version 1, then designed version 2, and finally version 3.
    </Intro>
    <Section id="problem" title="Managers find out too late why results changed"
      lead="CRMs show deals moving. HR tools run reviews twice a year. Managers judged the weeks in between from memory, and employees got vague feedback."/>
    <Section id="versions" title="What do you want to see?">
      <ul className="zevian-choices">{versions.map(({ id, name, number, label, tag, start, date, text, learned, demo, url, image, wide, alt }) => <li key={id}>
        <picture className="zevian-choice-cover">
          {wide && <source media="(min-width:901px)" srcSet={wide}/>}
          <img src={image} alt={alt}/>
        </picture>
        <div className="zevian-choice-copy">
          <h3>{number}. {name}</h3>
          <p>{text} {learned}</p>
          <p className="zevian-choice-label">{[label, date, tag, start && 'Start here'].filter(Boolean).join(' · ')}</p>
          <p className="zevian-links">
            <a className="zevian-open zevian-choice-page" href={`/zevian/${id}`}>See {name} <span aria-hidden="true">→</span></a>
            <a className="zevian-open" href={url} target="_blank" rel="noreferrer">{demo} <span aria-hidden="true">↗</span></a>
          </p>
        </div>
      </li>)}</ul>
    </Section>
    <Section id="results" title="What the work led to">
      <dl className="zevian-results">{results.map(([value, text]) => <div key={text}><dt>{value}</dt><dd>{text}</dd></div>)}</dl>
      <p className="zevian-note">All demos use sample data. Zevian has no paying customers.</p>
      <p className="zevian-links">
        <a className="zevian-open" href="https://zevian.co/" target="_blank" rel="noreferrer">zevian.co landing page <span aria-hidden="true">↗</span></a>
      </p>
    </Section>
    <Section id="reflection" title="Next time I would demo sooner"><CaseReflection project="zevian"/></Section>
    <NextProject name="Orderific" href="/orderific"/>
  </Page>;
}
