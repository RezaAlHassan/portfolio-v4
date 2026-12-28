import React, { useEffect } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App as LegacyApp, CaseImageProvider, pageMetadata as legacyMetadata } from './LegacyPortfolio';
import PortfolioHome from './PortfolioHome';
import Zevian from './figma/Zevian';
import ZevianInvestigate from './figma/ZevianInvestigate';
import ZevianAsk from './figma/ZevianAsk';
import ZevianScore from './figma/ZevianScore';
import Jayga from './figma/Jayga';
import Purno from './figma/Purno';
import Orderific from './figma/Orderific';
import CryptoOnboarding from './figma/CryptoOnboarding';
import AmbientBackground from './AmbientBackground';
import './portfolio.css';
import './figma/cases.css';
import './figma/purno.css';
import './figma/orderific.css';
import './secondary-pages.css';
import './case-typography.css';

const homeMetadata = ['Reza Al Hasan — Product designer, B2B and AI', 'Product designer for B2B and AI products, available immediately. Clear interfaces, reusable systems and working prototypes. Based in Dhaka.'];
export const pageMetadata = {
  ...legacyMetadata,
  '/crypto-onboarding': ['Crypto.com — Clearer onboarding case study', 'An onboarding redesign informed by a review of 11 platforms and two early guided sessions. Clearer progress, earlier nationality collection and two fewer screens overall.'],
  '/': homeMetadata, '/design': homeMetadata, '/product': homeMetadata,
  '/zevian': ['Zevian — AI assistant case study', 'Three versions of an AI product for managers, designed one after the other, from employee scoring to answers that link to their source.'],
  '/zevian/investigate': ['Zevian version 2 — Craft and design decisions', 'User flow, structure, four design rounds, states and the design system behind a finding that shows managers what changed and why.'],
  '/zevian/ask': ['Zevian version 3 — Discovery to product', 'How five interviews and two prototypes became an AI assistant that answers managers’ questions with sources.'],
  '/zevian/score': ['Zevian version 1 — Vibe coding and technical', 'First assumptions, planned features, data structure, scoring rules and what failed in the first version of Zevian.'],
  '/jayga': ['Jayga — Storage, billing and delivery', 'Product workflows, research and grid rules connecting client, admin and warehouse experiences.'],
  '/purno': ['Purno — Retail POS and owner experience', 'Research, category explorations, checkout, payment flows and owner screens for a connected retail system.'],
  '/orderific': ['Orderific — A shared system for connected apps', 'Components, RTL, themes, collaboration and handoff across a restaurant management platform with six connected apps.'],
  '/archive': ['Archived portfolio — Reza Al Hasan', 'The previous product and design portfolio.'],
  '/archive/design': ['Archived design portfolio — Reza Al Hasan', 'The previous design portfolio homepage.'],
  '/archive/product': ['Archived product portfolio — Reza Al Hasan', 'The previous product portfolio homepage.'],
};
export function App({ initialPath = null }) {
  const path = (initialPath ?? window.location.pathname).replace(/\/$/, '') || '/';
  const metadata = pageMetadata[path];
  useEffect(() => {
    document.body.style.background = metadata && !path.startsWith('/archive') ? '#fafafa' : '';
    if (!metadata) return;
    document.title = metadata[0];
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata[1]);
  }, [path, metadata]);
  if (path === '/archive' || path.startsWith('/archive/')) return <LegacyApp initialPath={path.replace(/^\/archive/, '') || '/'} />;
  if (['/', '/design', '/product'].includes(path)) return <div className="ambient-case-layout"><AmbientBackground/><CaseImageProvider><PortfolioHome/></CaseImageProvider></div>;
  const casePages = { '/zevian': Zevian, '/zevian/investigate': ZevianInvestigate, '/zevian/ask': ZevianAsk, '/zevian/score': ZevianScore, '/jayga': Jayga, '/purno': Purno, '/orderific': Orderific, '/crypto-onboarding': CryptoOnboarding };
  const CasePage = casePages[path];
  const isCaseStudy = Boolean(CasePage) || ['/zevian-hrms', '/portfolio', '/product/zevian', '/product/jayga', '/product/purno', '/product/orderific'].includes(path);
  if (isCaseStudy) return <div className="ambient-case-layout">
    <AmbientBackground/>
    {CasePage ? <CaseImageProvider><CasePage/></CaseImageProvider> : <div className="new-portfolio portfolio-secondary"><LegacyApp initialPath={path} modern/></div>}
  </div>;
  return <div className="new-portfolio portfolio-secondary"><LegacyApp initialPath={path} modern/></div>;
}
if (typeof document !== 'undefined') {
  const container = document.getElementById('root');
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  const matchesRoute = !container.dataset.route || container.dataset.route === currentPath;
  if (container.hasChildNodes() && matchesRoute) hydrateRoot(container, <App/>);
  else createRoot(container).render(<App/>);
}
