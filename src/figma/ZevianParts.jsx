// Shared layout for the Zevian overview and its three version pages.
import React from 'react';
import './zevian-updates.css';
import { ExpandableImage } from '../LegacyPortfolio';
import { PortfolioHeader, CaseStudyLayout } from '../PortfolioShared';

export const versions = [
  { id: 'investigate', name: 'Investigate', label: 'Craft and design decisions', date: 'Sep to Nov 2026', start: true,
    text: 'Shows managers what changed, where and why.',
    inside: ['User flow and information architecture', 'Four design rounds', 'States and edge cases', 'Design system'],
    image: '/showcase/zevian-investigate.webp', alt: 'Zevian finding that shows where meetings dropped' },
  { id: 'ask', name: 'Ask', label: 'Discovery to product', tag: 'Vibe coded', date: 'Dec 2026',
    text: 'Answers questions about a team, with sources.',
    inside: ['Five interviews and what they changed', 'Features I cut and kept', 'AI behaviour', 'Results so far'],
    image: '/showcase/zevian-ask-editor-crop.webp', alt: 'Zevian Ask editor with a question box and four suggested questions about a team' },
  { id: 'score', name: 'Score', label: 'Vibe coding and technical', date: 'Feb to Aug 2026',
    text: 'Scores weekly reports against a manager’s goals.',
    inside: ['First assumptions and planned features', 'Data structure in Supabase', 'Scoring rules', 'What failed'],
    image: '/showcase/zevian-dashboard-after.webp', alt: 'Zevian Score dashboard with one main team score' },
];

export function Page({ nav, children }) {
  return <div className="new-portfolio"><PortfolioHeader/><CaseStudyLayout items={nav}><main className="figma-case zevian-case">{children}</main></CaseStudyLayout></div>;
}

export function VersionNav({ current }) {
  return <nav className="zevian-versions" aria-label="Zevian versions">
    <a href="/zevian">Zevian overview</a>
    <ul>{versions.map(({ id, name }) => <li key={id}><a href={`/zevian/${id}`} aria-current={id === current ? 'page' : undefined}>{name}</a></li>)}</ul>
  </nav>;
}

export function Intro({ title, children, facts, url, name }) {
  return <header className="zevian-intro">
    <h1>{title}</h1>
    <p>{children}</p>
    <dl>{facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    {url && <a className="zevian-open" href={url} target="_blank" rel="noreferrer">Open {name} <span aria-hidden="true">↗</span></a>}
  </header>;
}

export function Section({ id, title, lead, children }) {
  return <section aria-labelledby={id}>
    <div className="zevian-heading"><h2 id={id} tabIndex={-1}>{title}</h2>{lead && <p>{lead}</p>}</div>
    {children}
  </section>;
}

export function Shot({ src, alt, caption }) {
  return <figure className="zevian-shot"><ExpandableImage src={src} alt={alt} className="showcase-expand"/>{caption && <figcaption>{caption}</figcaption>}</figure>;
}

export function Pair({ images }) {
  return <div className="zevian-pair">{images.map(([src, alt, caption]) => <Shot key={src} src={src} alt={alt} caption={caption}/>)}</div>;
}

// Takeaway, screen, then the reasons. Pass children to replace the single screen.
export function Decision({ skill, title, image, alt, children, problem, decision, why, tradeOff }) {
  const reasons = [['Problem', problem], ['Decision', decision], ['Why', why], ['Trade-off', tradeOff]].filter(([, text]) => text);
  return <article className="zevian-decision">
    <header><p className="zevian-skill">{skill}</p><h3>{title}</h3></header>
    {children || (image && <Shot src={image} alt={alt}/>)}
    <dl>{reasons.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
  </article>;
}

export function Notes({ items }) {
  return <dl className="zevian-notes">{items.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>;
}

export function Technical({ children }) {
  return <details className="zevian-more"><summary>Technical setup</summary><div className="zevian-more-body">{children}</div></details>;
}

export function Tech({ items }) {
  return <dl className="zevian-tech">{items.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>;
}

// Each lane is one actor. A step with `paths` is a choice, and each path says what happens next.
export function UserFlow({ lanes, note }) {
  return <figure className="zevian-flow">
    {lanes.map(({ actor, steps }) => <div className="zevian-lane" key={actor + steps[0].name}>
      <h3>{actor}</h3>
      <ol>{steps.map(({ name, text, paths }) => <li key={name} className={paths ? 'is-choice' : undefined}>
        <strong>{name}</strong>{text && <span>{text}</span>}
        {paths && <ul>{paths.map(([when, then]) => <li key={when}><b>{when}</b> {then}</li>)}</ul>}
      </li>)}</ol>
    </div>)}
    {note && <figcaption>{note}</figcaption>}
  </figure>;
}

export function SiteMap({ root, areas, note }) {
  return <figure className="zevian-sitemap">
    <p>{root}</p>
    <ul>{areas.map(({ name, text, items }) => <li key={name}>
      <h3>{name}</h3>{text && <p>{text}</p>}
      <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
    </li>)}</ul>
    {note && <figcaption>{note}</figcaption>}
  </figure>;
}

export function NextVersion({ id, text }) {
  const { name } = versions.find(version => version.id === id);
  return <a className="zevian-next" href={`/zevian/${id}`}><span>{text}</span><strong>{name} <span aria-hidden="true">→</span></strong></a>;
}
