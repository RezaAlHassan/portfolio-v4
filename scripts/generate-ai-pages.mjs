import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'dist');
const shell = await readFile(join(output, 'index.html'), 'utf8');
const routes = {
  'product': ['Reza Al Hasan — Product manager portfolio', 'Product management work across Zevian, Orderific, Jayga and Purno, led with a design approach.'],
  'design': ['Reza Al Hasan — Product design portfolio', 'Product design work across B2B software, AI workflows, retail and warehouse operations.'],
  'product/jayga': ['Jayga — Product case study', 'Product decisions, research, service journeys and storage rules from Jayga, November 2023 to August 2025.'],
  'product/zevian': ['Zevian — Product case study', 'Discovery and decisions behind a sales performance investigation prototype.'],
  'product/purno': ['Purno — Product case study', 'Product scope and design decisions behind a retail POS and owner app.'],
  'product/orderific': ['Orderific — Product and design systems case study', 'Design systems, documented naming rules and handoff across six responsive restaurant apps. BMS also supports LTR, RTL, light and dark modes.'],
  'zevian': ['Zevian — AI performance workflow case study', 'How Zevian turns weekly work reports into evidence-backed performance signals that managers can review and question.'],
  'zevian-hrms': ['Zevian HRMS — Interface system case study', 'An earlier HRMS concept and reusable interface system for attendance, employee records, calendars, approvals and work policies.'],
  'orderific': ['Orderific — Design system case study', 'Design systems and handoff rules across six responsive restaurant apps, with BMS examples in LTR, RTL, light and dark modes.'],
  'purno': ['Purno — POS product case study', 'A point-of-sale system connecting shop sales, inventory, payments and daily retail operations.'],
  'jayga': ['Jayga — Warehouse operations case study', 'A warehouse system connecting storage, pricing, billing, delivery and fulfilment.'],
  'portfolio': ['Portfolio redesign — Reza Al Hasan', 'How this portfolio moved from moodboards and section studies into one clear editorial design system.'],
  'sprint': ['2-week product design sprint — Reza Al Hasan', 'A focused two-week design sprint for complex B2B SaaS, AI and operational product workflows. From problem framing to states and engineering handoff.'],
};

// Share previews and canonical links need full addresses.
const site = 'https://rezaalhasan.space';
const shareImages = { 'zevian/ask':'ask', 'zevian/score':'score', orderific:'orderific', jayga:'jayga', purno:'purno', 'product/orderific':'orderific', 'product/jayga':'jayga', 'product/purno':'purno' };
const shareTags = (slug, title, description) => {
  const page = `${site}/${['design','product'].includes(slug) || !slug ? '' : `${slug}/`}`;
  const image = `${site}/share/${shareImages[slug] ?? 'zevian'}.jpg`;
  return `<link rel="canonical" href="${page}" /><meta property="og:type" content="website" /><meta property="og:site_name" content="Reza Al Hasan" /><meta property="og:title" content="${escapeHtml(title)}" /><meta property="og:description" content="${escapeHtml(description)}" /><meta property="og:url" content="${page}" /><meta property="og:image" content="${image}" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta name="twitter:card" content="summary_large_image" />`;
};

const escapeHtml = (value) => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const decode = (value) => value.replaceAll('&nbsp;',' ').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&#x27;',"'").replace(/&#(\d+);/g, (_,code) => String.fromCharCode(Number(code)));
const toMarkdown = (html, title, description, slug) => {
  const content = html
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/g, '\n# $1\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, '\n## $1\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, '\n### $1\n')
    .replace(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/g, '\nCaption: $1\n')
    .replace(/<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/g, '\n- **$1:** $2\n')
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/g, '\n$1\n')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/g, '\n- $1')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return `# ${title}\n\n> ${description}\n\n${decode(content)}\n\n---\n\n[View the visual ${slug === 'sprint' ? 'page' : 'case study'}](/${slug})\n`;
};

const vite = await createServer({ root, configFile:false, server:{ middlewareMode:true }, appType:'custom', logLevel:'error' });
try {
  const { App, pageMetadata } = await vite.ssrLoadModule('/src/main.jsx');
  for (const [path, metadata] of Object.entries(pageMetadata)) { if (path !== '/') routes[path.slice(1)] = metadata; }
  for (const [slug, metadata] of Object.entries(routes)) {
    if (slug !== 'crypto-onboarding' && slug !== 'archive' && !slug.startsWith('archive/') && !slug.startsWith('zevian/')) routes[`archive/${slug}`] = [`Archived ${metadata[0]}`, metadata[1]];
  }
  const homeDescription = pageMetadata['/'][1];
  const entry = renderToString(React.createElement(App, { initialPath:'/' }));
  await writeFile(join(output, 'index.html'), shell
    .replace(/<title>.*?<\/title>/s, '<title>Reza Al Hasan — Product designer, B2B and AI</title>')
    .replace(/<meta name="description" content=".*?"\s*\/?>/s, `<meta name="description" content="${homeDescription}" />`)
    .replace('</head>', `${shareTags('', 'Reza Al Hasan — Product designer, B2B and AI', homeDescription)}</head>`)
    .replace('<div id="root"></div>', `<div id="root" data-route="/">${entry}</div>`));
  // Both hosts serve this file for addresses that do not exist.
  await writeFile(join(output, '404.html'), `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><meta name="robots" content="noindex" /><title>Page not found — Reza Al Hasan</title><style>@font-face{font-family:Outfit;src:url('/fonts/outfit-400.ttf') format('truetype')}body{margin:0;min-height:100vh;display:grid;place-content:center;gap:16px;padding:24px;background:#f2f2f2;color:#000;font:18px/1.5 Outfit,sans-serif}h1{margin:0;font-size:36px;font-weight:400;line-height:1.2}p{margin:0}a{color:#1d4ed8}</style></head><body><h1>Page not found</h1><p>This address does not exist. <a href="/">See my work</a></p></body></html>`);
  for (const [slug, [title, description]] of Object.entries(routes)) {
    const rendered = renderToString(React.createElement(App, { initialPath:`/${slug}` }));
    const person = {'@type':'Person',name:'Reza Al Hasan',jobTitle:'Product Designer'};
    const jsonLd = JSON.stringify(slug === 'sprint'
      ? {'@context':'https://schema.org','@type':'Service',name:title,description,provider:person,url:`/${slug}`}
      : {'@context':'https://schema.org','@type':'CreativeWork',name:title,description,author:person,inLanguage:'en',url:`/${slug}`}).replaceAll('<','\\u003c');
    const html = shell
      .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(title)}</title>`)
      .replace(/<meta name="description" content=".*?"\s*\/?>/s, `<meta name="description" content="${escapeHtml(description)}" />`)
      .replace('</head>', `${shareTags(slug, title, description)}<link rel="alternate" type="text/markdown" href="/ai/${slug}.md" title="AI-readable case study" /><script type="application/ld+json">${jsonLd}</script></head>`)
      .replace('<div id="root"></div>', `<div id="root" data-route="/${slug}">${rendered}</div>`);
    const htmlPath = join(output, slug, 'index.html');
    await mkdir(dirname(htmlPath), { recursive:true });
    await writeFile(htmlPath, html);
    const markdownPath = join(output, 'ai', `${slug}.md`);
    await mkdir(dirname(markdownPath), { recursive:true });
    await writeFile(markdownPath, toMarkdown(rendered, title, description, slug));
  }
} finally {
  await vite.close();
}

console.log(`Generated ${Object.keys(routes).length} complete HTML and Markdown pages.`);
