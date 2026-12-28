// Shared layout for the Zevian overview and its three version pages.
import React, { useEffect, useRef, useState } from 'react';
import './zevian-updates.css';
import { ExpandableImage } from '../LegacyPortfolio';
import { PortfolioHeader, CaseStudyLayout } from '../PortfolioShared';

// In the order they were designed. Each one started after the one before it was demoed and iterated.
export const versions = [
  { id: 'score', number: 1, name: 'Score', label: 'Vibe coding and technical', date: 'Feb to Aug 2026',
    text: 'AI scores weekly reports against a manager’s goals.',
    learned: 'Interviews showed that a score hides the real data.',
    demo: 'Score demo', url: 'https://demo.zevian.co/dashboard',
    image: '/showcase/zevian-score-cover.webp', alt: 'Zevian Score dashboard with one main team score, on a blue background' },
  { id: 'investigate', number: 2, name: 'Investigate', label: 'Craft and design decisions', date: 'Sep to Nov 2026', start: true,
    text: 'Shows managers what changed in their team, where and why.',
    learned: 'Interviews showed that it needs more business context.',
    demo: 'Investigate prototype', url: 'https://zevian-v3.netlify.app/',
    image: '/showcase/zevian-investigate-cover.webp', alt: 'Zevian finding that shows where meetings dropped, on a blue background' },
  { id: 'ask', number: 3, name: 'Ask', label: 'Discovery to product', tag: 'Vibe coded', date: 'Dec 2026 to present',
    text: 'Answers questions about a team and links to the source.',
    learned: 'I designed it last, from what the first two taught me.',
    demo: 'Ask demo', url: 'https://zevian-ask.rezahasan1198.workers.dev/#ask',
    image: '/showcase/zevian-ask-editor.webp', wide: '/showcase/zevian-ask-wide-cover.webp', alt: 'Zevian Ask editor with a question box and four suggested questions about a team' },
];

export function Page({ nav, children }) {
  return <div className="new-portfolio"><PortfolioHeader/><CaseStudyLayout items={nav}><main className="figma-case zevian-case">{children}</main></CaseStudyLayout></div>;
}

export function VersionNav({ current }) {
  return <nav className="zevian-versions" aria-label="Zevian versions">
    <a href="/zevian">Zevian overview</a>
    <ul>{versions.map(({ id, name, number }) => <li key={id}><a href={`/zevian/${id}`} aria-current={id === current ? 'page' : undefined}>{number}. {name}</a></li>)}</ul>
  </nav>;
}

export function Intro({ title, children, facts, version, media, links }) {
  const { url, name } = versions.find(({ id }) => id === version) || {};
  return <header className="zevian-intro">
    <h1>{title}</h1>
    <p>{children}</p>
    {media}
    <dl>
      {facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
      {links && <div className="zevian-live"><dt>Live links</dt>{links.map(([label, href]) => <dd key={href}><a href={href} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a></dd>)}</div>}
    </dl>
    {url && <a className="zevian-open" href={url} target="_blank" rel="noreferrer">See {name} live <span aria-hidden="true">↗</span></a>}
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

// A close crop on a quiet tint. `mark` outlines one area: left, top, width and height in percent.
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

// A decision in one column: title, reasons, then one visual. Pass children to replace the single screen.
export function Choice({ skill, title, image, alt, problem, decision, why, tradeOff, children }) {
  const reasons = [['Problem', problem], ['Decision', decision], ['Why', why], ['Trade-off', tradeOff]].filter(([, text]) => text);
  return <article className="zevian-choice">
    <header><p className="zevian-skill">{skill}</p><h3>{title}</h3></header>
    <dl>{reasons.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
    <div className="zevian-choice-media">{children || <Shot src={image} alt={alt}/>}</div>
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

export function Notes({ items }) {
  return <dl className="zevian-notes">{items.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>;
}

export function Technical({ children }) {
  return <details className="zevian-more"><summary>Technical setup</summary><div className="zevian-more-body">{children}</div></details>;
}

export function Tech({ items }) {
  return <dl className="zevian-tech">{items.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>;
}

// Flowcharts from scripts/zevian-diagrams.py. Narrow columns get the tall version, so the text stays readable.
const diagramSizes = {
  'investigate-user-flow': [[1200, 780], [440, 1299]],
  'ask-user-flow': [[1200, 740], [440, 1299]],
  'score-user-flow': [[1200, 800], [440, 1503]],
  'investigate-setup-flow': [[1200, 360], [440, 556]],
  'investigate-structure': [[1200, 542], [440, 978]],
  'ask-structure': [[1200, 542], [440, 1308]],
  'score-structure': [[1200, 674], [440, 1420]],
  'score-data-structure': [[1200, 168], [440, 570]],
};

export function Diagram({ name, alt, note }) {
  return <figure className="zevian-diagram">
    {['', '-tall'].map((version, index) => <div key={name + version} className={`zevian-diagram${version || '-wide'}`} style={{ '--ratio': diagramSizes[name][index].join('/') }}>
      <ExpandableImage src={`/zevian/diagrams/${name}${version}.webp`} alt={alt}/>
    </div>)}
    {note && <figcaption>{note}</figcaption>}
  </figure>;
}

export function NextVersion({ id, text }) {
  const { name, number } = versions.find(version => version.id === id);
  return <a className="zevian-next" href={`/zevian/${id}`}><span>{text}</span><strong>{number}. {name} <span aria-hidden="true">→</span></strong></a>;
}
