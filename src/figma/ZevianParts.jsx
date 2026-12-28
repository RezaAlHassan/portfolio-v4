// Shared layout for the Zevian overview and its three version pages.
import React, { useEffect, useRef, useState } from 'react';
import './zevian-updates.css';
import { ExpandableImage } from '../LegacyPortfolio';
import { PortfolioHeader, CaseStudyLayout } from '../PortfolioShared';

// In the order they were designed. Each one started after the one before it was demoed and iterated.
export const versions = [
  { id: 'score', number: 1, name: 'Score', label: 'Vibe coding and technical', date: 'Feb to Aug 2026',
    text: 'Scores weekly reports against a manager’s goals.',
    inside: ['First assumptions and planned features', 'Data structure in Supabase', 'Scoring rules', 'What failed'],
    image: '/showcase/zevian-dashboard-after.webp', alt: 'Zevian Score dashboard with one main team score' },
  { id: 'investigate', number: 2, name: 'Investigate', label: 'Craft and design decisions', date: 'Sep to Nov 2026', start: true,
    text: 'Shows managers what changed, where and why.',
    inside: ['User flow and information architecture', 'Four design rounds', 'States and edge cases', 'Design system'],
    image: '/showcase/zevian-investigate.webp', alt: 'Zevian finding that shows where meetings dropped' },
  { id: 'ask', number: 3, name: 'Ask', label: 'Discovery to product', tag: 'Vibe coded', date: 'Dec 2026',
    text: 'Answers questions about a team, with sources.',
    inside: ['Five interviews and what they changed', 'Features I cut and kept', 'AI behaviour', 'Results so far'],
    image: '/showcase/zevian-ask-editor-crop.webp', alt: 'Zevian Ask editor with a question box and four suggested questions about a team' },
];

// `tone` gives a version its own quiet tint.
export function Page({ nav, tone, children }) {
  return <div className="new-portfolio"><PortfolioHeader/><CaseStudyLayout items={nav}><main className={`figma-case zevian-case${tone ? ` is-${tone}` : ''}`}>{children}</main></CaseStudyLayout></div>;
}

export function VersionNav({ current }) {
  return <nav className="zevian-versions" aria-label="Zevian versions">
    <a href="/zevian">Zevian overview</a>
    <ul>{versions.map(({ id, name, number }) => <li key={id}><a href={`/zevian/${id}`} aria-current={id === current ? 'page' : undefined}>{number}. {name}</a></li>)}</ul>
  </nav>;
}

export function Intro({ title, children, facts, url, name, media }) {
  return <header className="zevian-intro">
    <h1>{title}</h1>
    <p>{children}</p>
    {media}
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

// A close crop on the version's tint. `mark` outlines one area: left, top, width and height in percent.
export function Frame({ src, alt, ratio, mark, caption }) {
  return <figure className="zevian-frame" style={{ '--ratio': ratio }}>
    <div>
      <ExpandableImage src={src} alt={alt}/>
      {mark && <span className="zevian-mark" aria-hidden="true" style={{ left: `${mark[0]}%`, top: `${mark[1]}%`, width: `${mark[2]}%`, height: `${mark[3]}%` }}/>}
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

// Notes line up with the image. The first value of each note is its height on the image in percent.
export function Annotated({ src, alt, ratio, notes }) {
  return <div className="zevian-annotated">
    <Frame src={src} alt={alt} ratio={ratio}/>
    <ol>{notes.map(([top, name, text]) => <li key={name} style={{ '--top': `${top}%` }}><strong>{name}</strong><span>{text}</span></li>)}</ol>
  </div>;
}

// A decision with its reasons beside the title, so the screens below can take any layout.
export function Choice({ skill, title, problem, decision, tradeOff, side, children }) {
  return <article className={`zevian-choice${side ? ' is-side' : ''}`}>
    <header><p className="zevian-skill">{skill}</p><h3>{title}</h3></header>
    <dl>{[['Problem', problem], ['Decision', decision], ['Trade-off', tradeOff]].map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
    <div className="zevian-choice-media">{children}</div>
  </article>;
}

// Silent product clip. It plays only while visible and stays paused for reduced motion.
export function Clip({ src, poster, label }) {
  const video = useRef(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const element = video.current;
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
      else if (!stopped.current) element.play().catch(() => {});
    }, { threshold: .25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const toggle = () => {
    stopped.current = playing;
    if (playing) video.current.pause(); else video.current.play().catch(() => {});
  };
  return <div className="zevian-clip">
    <video ref={video} src={src} poster={poster} width="1600" height="1086" aria-label={label} muted loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}/>
    <button type="button" onClick={toggle}>{playing ? 'Pause' : 'Play'}</button>
  </div>;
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
  const { name, number } = versions.find(version => version.id === id);
  return <a className="zevian-next" href={`/zevian/${id}`}><span>{text}</span><strong>{number}. {name} <span aria-hidden="true">→</span></strong></a>;
}
