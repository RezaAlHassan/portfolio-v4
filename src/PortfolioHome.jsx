import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PortfolioHeader, PortfolioFooter } from './PortfolioShared';
import { ExpandableImage } from './LegacyPortfolio';
const projectTooltips = {
  Zevian: ['Product Designer', 'Discovery & Prototyping'],
  Jayga: ['Product Lead', 'Workflows & Interface Design'],
  Orderific: ['Product Designer', 'Design Systems'],
  Purno: ['Product Designer', 'POS Design'],
};

function ProjectTooltip({ name, children }) {
  const labels = projectTooltips[name];
  const [visible, setVisible] = useState(false);
  const [domain, setDomain] = useState(false);
  const state = useRef({ pointer: false, focus: false, open: false, dismissed: false });
  const timer = useRef(null);
  const tooltip = useRef(null);
  const anchor = useRef(null);
  const position = (x, y) => {
    anchor.current = { x, y };
    const pill = tooltip.current;
    if (!pill) return;
    const { width, height } = pill.getBoundingClientRect();
    // Card reveal animations make fixed positioning relative to the card, so offset from the card itself.
    const card = pill.parentElement.getBoundingClientRect();
    const left = Math.min(x + 16, Math.min(card.right, window.innerWidth) - width - 12);
    const top = y + 16 + height > window.innerHeight - 12 ? y - height - 16 : y + 16;
    pill.style.left = `${Math.max(12, left) - card.left}px`;
    pill.style.top = `${Math.max(12, top) - card.top}px`;
  };
  useLayoutEffect(() => {
    const pill = tooltip.current;
    const labels = [...pill.children];
    const fitLabel = () => {
      const active = labels[pill.dataset.domain ? 1 : 0];
      const styles = window.getComputedStyle(pill);
      pill.style.width = `${active.getBoundingClientRect().width + parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight)}px`;
    };
    fitLabel();
    const observer = new ResizeObserver(entries => {
      if (entries.some(entry => entry.target !== pill)) fitLabel();
      if (anchor.current) position(anchor.current.x, anchor.current.y);
    });
    labels.forEach(label => observer.observe(label));
    observer.observe(pill);
    return () => observer.disconnect();
  }, [domain]);
  const positionForFocus = element => {
    const bounds = element.getBoundingClientRect();
    position(bounds.left, Math.min(bounds.bottom, window.innerHeight) - 64);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const show = () => {
    if (state.current.open || state.current.dismissed) return;
    state.current.open = true;
    setDomain(false);
    setVisible(true);
    timer.current = window.setTimeout(() => { setDomain(true); timer.current = null; }, 1000);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    timer.current = null;
    state.current.open = false;
    setVisible(false);
    setDomain(false);
  };
  const leave = () => {
    if (state.current.pointer || state.current.focus) return;
    state.current.dismissed = false;
    hide();
  };
  return <div className="portfolio-cover-interaction" role="group" aria-label={`${name}: ${labels.join(', ')}`}
    onPointerEnter={event => {
      if (event.pointerType === 'touch') return;
      state.current.pointer = true;
      state.current.dismissed = false;
      position(event.clientX, event.clientY);
      show();
    }}
    onPointerMove={event => {
      if (event.pointerType !== 'touch') position(event.clientX, event.clientY);
    }}
    onPointerLeave={event => {
      state.current.pointer = false;
      if (state.current.focus) positionForFocus(event.currentTarget);
      leave();
    }}
    onFocusCapture={event => {
      // Mouse clicks must not leave a cursor pill behind after the pointer exits.
      state.current.focus = !state.current.pointer;
      if (state.current.focus) positionForFocus(event.currentTarget);
      show();
    }}
    onBlurCapture={event => {
      if (event.currentTarget.contains(event.relatedTarget)) return;
      state.current.focus = false;
      leave();
    }}
    onKeyDownCapture={event => {
      if (event.key === 'Escape') { state.current.dismissed = true; hide(); }
    }}>
    {children}
    <div ref={tooltip} className="portfolio-project-tooltip" role="tooltip" aria-hidden={!visible} data-visible={visible || undefined} data-domain={domain || undefined}>
      <span aria-hidden={domain}>{labels[0]}</span>
      <span aria-hidden={!domain}>{labels[1]}</span>
    </div>
  </div>;
}

const projects = [
  { name: 'Zevian', tags: ['AI sales tool', 'Discovery', 'Product strategy'], metric: '5 interviews · 3 versions · Live demo', image: '/showcase/zevian-investigate-cover.webp', className: 'zevian', href: '/zevian', alt: 'Zevian version 2 finding: positive replies are unchanged and meetings are down 40 percent, on a blue background' },
  { name: 'Orderific', tags: ['Restaurant SaaS', 'Design systems', 'Leadership'], metric: 'Six connected apps · Designer onboarding from 4 weeks to 2', image: '/showcase/orderific-cover.webp', className: 'orderific', href: '/orderific', alt: 'Orderific restaurant dashboard on an orange background' },
  { name: 'Jayga', tags: ['Warehouse platform', 'Product strategy', 'Field research'], metric: 'Shipped in 4 months against a 6-month deadline · UNDP first client', image: '/showcase/jayga-invoice-cover.webp', className: 'jayga', href: '/jayga', alt: 'Jayga invoice preview with storage dates, space used and amounts, on a green background' },
  { name: 'Purno', tags: ['Retail POS', 'Interface', 'Usability testing'], metric: 'Funded by Antler + Orange Corners', image: '/showcase/purno-cover.webp', className: 'purno', href: '/purno', alt: 'Purno point of sale payment screen' },
];

export default function PortfolioHome() {
  return <div className="new-portfolio">
    <PortfolioHeader/>
    <main className="portfolio-width portfolio-home" id="work">
      <div className="portfolio-intro">
        <div>
          <h1>Product designer, B2B and AI</h1>
          <p>I design and ship B2B and AI products end to end. I talk to users, turn research into flows, build and maintain the Figma tokens, and ship to a production Git branch. My work has been funded by Antler and Orange Corners and used by UNDP.</p>
        </div>
        <a className="portfolio-intro-portrait" href="/about" aria-label="About Reza"><img src="/reza-and-cat.jpg" alt="Reza holding his cat" width="168" height="168"/></a>
      </div>
      <section className="portfolio-projects" aria-label="Selected projects">
        {projects.map((project, index) => <article className="portfolio-project" key={project.name}>
          <ProjectTooltip name={project.name}>
          <div className={`portfolio-cover ${project.className}`}>
            <img src={project.image} alt={project.alt} loading={index < 2 ? 'eager' : 'lazy'}/>
          </div>
          <div className="portfolio-project-copy">
            <h2><a className="portfolio-project-link" href={project.href}>{project.name}</a></h2>
            <p className="portfolio-project-tags">{project.tags.map((tag, i) => <React.Fragment key={tag}>{i > 0 && ' '}<span>{tag}{i < project.tags.length - 1 && ' ·'}</span></React.Fragment>)}</p><p className="project-metric">{project.metric}</p>
          </div>
          </ProjectTooltip>
        </article>)}
      </section>
      <section className="portfolio-more" aria-labelledby="other-work-title">
        <h2 id="other-work-title">Other work</h2>
        <a className="portfolio-work-row" href="/crypto-onboarding">
          <h3>Crypto.com concept</h3>
          <p className="portfolio-work-keywords">Onboarding · Progress · UX research</p>
          <p className="portfolio-work-proof">Unsolicited redesign · 11 platforms reviewed</p>
          <img src="/figma/13a84.svg" alt="" width="20" height="20"/>
        </a>
        <a className="portfolio-work-row" href="/zevian-hrms">
          <h3>Zevian HRMS</h3>
          <p className="portfolio-work-keywords">HR tools · Design systems · Prototyping</p>
          <p className="portfolio-work-proof">25k+ views on Dribbble</p>
          <img src="/figma/13a84.svg" alt="" width="20" height="20"/>
        </a>
        <a className="portfolio-work-row" href="/ai-workflows">
          <h3>AI workflows</h3>
          <p className="portfolio-work-keywords">Research · Prototyping · Development</p>
          <p className="portfolio-work-proof">SQL · Supabase · Automations</p>
          <img src="/figma/13a84.svg" alt="" width="20" height="20"/>
        </a>
      </section>
      <section className="portfolio-gallery" aria-labelledby="eve-title">
        <div className="portfolio-gallery-head"><h2 id="eve-title">Eve</h2><p>Pitch deck for electric scooters in Bangladesh</p><p className="portfolio-gallery-fact">$100K seed from Accelerating Asia</p></div>
        <div className="portfolio-gallery-images">
          <ExpandableImage src="/showcase/eve-cover.webp" alt="Eve pitch deck cover with a blue electric scooter and charger" className="showcase-expand"/>
          <ExpandableImage src="/showcase/eve-range.webp" alt="Eve pitch deck slide showing three scooter models" className="showcase-expand"/>
        </div>
      </section>
      <a className="portfolio-github" href="https://github.com/RezaAlHassan" target="_blank" rel="noreferrer">
        <span className="portfolio-github-head">
          <img src="/figma/71f48.svg" alt="" width="24" height="24"/>
          <h2>31 projects across frontend and backend</h2>
          <span className="portfolio-github-cta">GitHub <span aria-hidden="true">→</span></span>
        </span>
        <p>I build the products I design. My public repositories include React interfaces and working prototypes, backend work with SQL and Supabase, and automation scripts with tests across separate development and production branches.</p>
      </a>
      <PortfolioFooter contained/>
    </main>
  </div>;
}
