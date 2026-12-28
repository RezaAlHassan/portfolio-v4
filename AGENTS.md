# Agent guide

## Project purpose

This repository contains Reza Al Hasan's product-design portfolio. Preserve factual distinctions between projects, especially:

- Zevian: Reza's own product/startup for evidence-backed AI performance signals.
- Zevian HRMS: an earlier, broader HR management concept and interface-system project.

## Zevian story update (27 December 2026): this overrides every Zevian note below

- `/zevian` tells one story in three versions: Score, Investigate and Ask. Older notes that call Zevian sunset, limit it to two stages or two prototypes, or ask for a link to the old Netlify case no longer apply.
- Zevian Ask is a live demo on sample data at `https://zevian-ask.rezahasan1198.workers.dev/#ask`. Its HubSpot, Gmail and Calendar connections are samples. Never describe them as real integrations.
- Reza confirmed on 27 December 2026: no paying customers in any version. Three managers used Zevian Ask and all three liked it. One spends 1 to 2 hours a week reviewing or keeping up with a 4 person team, and said Ask is really helpful even with a small team. That time is current effort. Do not present it as time saved.
- `https://zevian.co/` is Zevian's landing page (supplied by Reza on 27 December 2026), with separate pages for founders and sales teams, a sample company demo and an early access form. No signup numbers are known. Do not claim any.
- The live site does not link to `rezaalhasan.netlify.app/zevian`, because that page claims two paying customers and a founder role.
- Reza asked for one page per version (28 December 2026). This replaces the stage picker. `/zevian` is a short overview with three large choices. `/zevian/investigate` is craft and design decisions and is the recommended start. `/zevian/ask` is discovery to product, with a small "Vibe coded" tag. `/zevian/score` is vibe coding and technical. Decisions show in full on these pages. Old hashes (`/zevian#score` and so on) redirect. Shared layout lives in `src/figma/ZevianParts.jsx`.
- Investigate redesign (Reza, 28 December 2026). Reza asked for subtle contrast, clean hierarchy and more variety. References: johntorres.co Nutanix Prism and kiabai.me Dishpeek, for direction only. The page has a silent product clip with a Pause button, one annotation style (thin line, small number, short label), and five decisions with different layouts (`Choice` in `ZevianParts.jsx`). Reza approved this direction and asked for it on Ask, Score and the overview, with the original light grey background and glow. All four pages share one layout and one panel colour (`--tint`). Do not bring back the warm tint.
- Images and the clip in `public/zevian/investigate/` are captured from the prototype in the `zevian-ng-plus` repository. Two sample data errors are fixed in the captures only: "39 and 48 replies" reads 112 and 88 (total 200, as in Figma), and Connect Rate 19 reads 10%.
- Version order (Reza, 28 December 2026): the versions were designed one after the other. Version 1 (Score) was designed and iterated, then version 2 (Investigate), and finally version 3 (Ask). Number them 1, 2, 3 and list them in that order. Do not write that versions were combined or merged. Ask was designed last, from what versions 1 and 2 taught.
- Space (Reza, 28 December 2026): one main thing per section, with clear empty space between sections and inside them. Reza later asked to reduce the first, larger gaps slightly: 144px between sections and 48px inside them on desktop. On all Zevian pages each section and each decision has one main visual. Split a section before adding a second visual. Text runs in one column: title, text, then the visual. Side by side is only for comparing images or for diagrams.
- Flowcharts (approved by Reza, 28 December 2026): user flows, structure maps, the setup comparison and the Score data chain are images in `public/zevian/diagrams/`, drawn by `scripts/zevian-diagrams.py` in the style of the Purno user flows. Each has a wide and a tall version. Get Reza's approval before changing their logic.
- No repeats (Reza, 28 December 2026). Each fact has one home. The overview has one block per version (what it does, what I learned, page link, demo link), then the result numbers. The full interview findings live only in `ProcessMap` on Ask. Investigate shows its interview findings inside the design rounds. Score pairs its three assumptions with what the interviews showed. The 3 of 3 and reply rate figures are on the overview only; the 400 messages, the six value propositions and the 4 person team comment are on Ask only. Check these before adding text.
- Version cards on `/zevian` match the homepage project cards (Reza, 28 December 2026): 4:3 covers on the blue gradient, the same type sizes, gaps and hover zoom. Score and Investigate share a row and Ask spans the next one. Covers: `zevian-score-cover.webp`, `zevian-investigate-cover.webp`, `zevian-ask-wide-cover.webp` (desktop) and `zevian-ask-editor.webp` (900px and below).
- Overview links (Reza, 28 December 2026): all live links sit in one "Live links" row under the role, time, scope and project facts: Score demo, Investigate prototype, Ask demo, landing page. The version cards carry no live links; the whole card opens its version page. No blue links on the overview.
- Share previews, canonical links and `404.html` come from `scripts/generate-ai-pages.mjs`. The main address is `https://rezaalhasan.space`. Share images are JPGs in `public/share/`; regenerate one when its cover changes.
- Investigate is a prototype. Do not say it was built or shipped.
- User flows and structure maps on the three pages are mapped from the finished products and Reza's own documents. Keep the "Mapped from" captions. The survey charts (12 responses) and Supabase tables on the Score page come from the earlier HR concept. Keep them labelled that way.
- Each problem in a stage repeats the same labels: Problem, Decision, Trade-off. Leave Trade-off out when no source documents one.
- The homepage has no live product rows (Reza removed them, 28 December 2026). Product links stay on `/zevian`.
- The overview intro says Zevian is Reza's own project and product, and that Reza chose speed over polish (Reza, 28 December 2026). Do not write that Zevian was polished.
- Investigate images hold at least 2 pixels per displayed pixel at 1440 px wide (Reza found them blurry, 28 December 2026). Rounds 1 to 3, the button sheet and the token sheet are close redraws of 1x Figma screenshots in the same fonts and tokens. Replace them if Reza supplies 3x Figma exports. Do not embed Figma: it loads slowly and hides text from search and screen readers.
- Zevian is ongoing since February 2026 (Reza, 28 December 2026; replaces 8 and 11 months). Write "Feb 2026 to present". Version dates (Score Feb to Aug, Investigate Sep to Nov, Ask Dec to present) come from commit history and dated captures.
- Version 1 problems and before and after screens come from Reza's earlier case study. The outreach result (0.3% to 6% across 400 messages in three months) comes from Reza's CV. On 28 December 2026 Reza asked to use most of that case study's content, so its price test is included. Still leave out its customer count, founder role and usefulness rating.
- Refined on Reza's request (27 December 2026). Product links on `/zevian` are quiet: small images with a "See Score live" style button (white, black text, grey border) at the top of each version page (Reza, 28 December 2026), no status pills or black buttons. Blue is only for links and the selected stage. `/zevian` images sit on one flat backdrop (#e1e6ee); the homepage cover keeps its blue gradient.
- Score and Ask lead with product decisions, because their visuals are weaker. Investigate leads with interface design. Keep Problem, Decision and Trade-off as the labels.
- Score was vibe coded with SQL on Supabase. API keys connected the application with Resend. Keep this in a closed "Technical setup" accordion. The visible point is that Reza understood the data types and table fields, and this shaped the design. Field names come from `schema.sql` in the public `zevian-ai` repository.
- Interviews (Reza, 27 December 2026; this replaces every "10+" note below): five in total. Version 1 started from Reza's assumption, then three interviews tested it: head of sales, outbound agency owner, startup founder. Two interviews were about version 2: growth partnerships manager, sales team lead. Use roles only. Never publish names or companies.
- Readability pass approved by Reza (28 December 2026). `/zevian` uses six text sizes: 48, 36, 28, 22, 18 (body) and 16 (labels). It opens with one large Ask image. Section and decision headings state the takeaway. The feature chart sits open on the Ask page.
- Use few tables and boards on `/zevian` (Reza, 27 December 2026). Two maps in `src/figma/ZevianMaps.jsx` carry the story. `ProcessMap`: assumptions, Score, Investigate, then Ask, designed last from what versions 1 and 2 taught. No finding went straight into Ask. `FeatureLines`: what was cut, kept and added. The only table is the Score data fields. The interview board image is no longer on the page.
- "Managers do not trust AI" and "the Ask AI feature was liked" come from Reza, not from the five interview files. Keep them without a role or a name until Reza says who said them.
- Keep copy short: one sentence per problem, decision and trade-off. Method line: "iterative concept testing". Do not call it usability testing.
- Do not list SQL, API keys or Resend under Ask. The public Ask demo has no database, API key or email.
- Design system figures (39 base colours, 66 roles) and images come from the "Design System" page of the Zevian v4 Figma file.
- `zevian-investigate-cover.webp` is the Zevian cover on the homepage: the Investigate finding, cropped, on the blue background (Reza, 28 December 2026). `zevian-ask-editor-crop.webp` is the supplied Ask screenshot, used for Ask on the Zevian pages. The positioning section shows the landing page.
- `public/showcase/zevian-ask-*.webp` are captures of the live demo on the flat backdrop.

## Visual and audit update (25 December 2026): these override everything below

- Homepage order: Zevian, Orderific, Jayga, Purno (Reza, 28 December 2026). The next project links follow the same order. The Jayga cover is a crop of the invoice screen. The Zevian description stays on one line. Covers are 4:3 stills: coloured-background slides in `public/showcase/` for all four projects. The real warehouse photo stays inside the Jayga case study (the user wants it for character). No marquee or video on the homepage. Reza's photo sits beside the intro.
- Project colours: Orderific orange, Zevian blue gradient, Purno purple, Jayga green. Use `Showcase` from `PortfolioShared.jsx` for large case images.
- `public/corrected/` and `public/showcase/` hold web copies with sample-data fixes (totals, typos, duplicate rows, placeholder contacts). Original exports stay unchanged. Use the corrected copies on live pages; never show real phone numbers or emails in screenshots.
- Both image viewers share `SlideToolbar.jsx`: named tabs left and arrows right, above the image. Keep the controls out of the space below the caption. The earlier Zevian case is linked once, in the top links.
- Supporting text is `#595959`, replacing `#868686` and `#747474`, for WCAG AA contrast.
- Zevian shows the interview synthesis board and four design rounds. Dates: Feb 2026 to present.
- Orderific's component section follows one Standard Input from problem to result. Reza confirmed on 25 December 2026 that the drop in detachment was not measured. Say it fell, and never restore the 50% to 20% figure.
- Purno: funded by Orange Corners ($10K) and Antler. The "about 20%" transaction claim is removed from the callout image too.
- About: 4 years of experience, remote worldwide or hybrid/on-site in Dhaka. The page-view counter is removed. Reza does not want a CV on the site: do not link or publish one. The outdated PDF was deleted on 28 December 2026. `public/.assetsignore` keeps the folder out of Cloudflare uploads.
- Eve is shown as two pitch-deck slides on the homepage. The $100K seed from Accelerating Asia (Cohort 14, December 2026) is a company fact. Reza's exact role is unconfirmed, so do not credit the deck or Reza with the raise.

## Locked content decisions (23 November 2026) — these override older notes below

- Positioning: "Product designer, B2B and AI". Design only; no PM wording in the homepage hero or About. Name everywhere: Reza Al Hasan (GitHub URLs keep `RezaAlHassan`).
- About shows "Available immediately." with the contact button. The INTJ section and the visitor-counter "View count" fallback text are removed. Each experience entry has one outcome line.
- Removed from the site and not to be restored: Zevian "two paying customers", Purno "~20% faster", Orderific "28% less dev time", Jayga "~40% less dev time".
- Case template (shared `src/CaseOutcome.jsx`): Outcome, 3 metrics, key decision with the rejected alternative near the top; `CaseReflection` (What didn't work, What's next) at the end. Content per case lives in `CaseOutcome.jsx`.
- Zevian: sunset after 10+ discovery conversations showed performance causes sat outside the system's data. No paying customers. 2 prototypes (React v1 scoring; the investigation workflow, demoed in Figma first and later built as a prototype — the "Investigation prototype" link). 3 requirements surfaced: fit existing tools rather than add a dashboard, reduce cognitive load, include business context. Purno's outcome says "supported by", not "driven by", the prototype.
- Orderific: design system across 6 apps; fewer detached components after configurable properties (unmeasured); ~25% fewer design–engineering review meetings over 8 weeks; designer onboarding 4 → 2 weeks (3 designers); 3 token layers. BMS RTL was built first with detached components; next step is RTL as a component property.
- Jayga: delivered in 4 months against a 6-month deadline; ~3× projected revenue per m² (assumes rack levels priced separately); UNDP first client, stated without implying cause. The founder made final decisions; Reza owned roadmap and backlog. "What's next" still needed.
- Purno: $10K seed funding from Orange Corners, driven by the design prototype; 3 applications; 5 POS products audited. "What's next" still needed.

## Current Figma redesign (October 2026)

- User clarification, 5 November 2026: Zevian's design work includes a RAG workflow and decisions about controllable AI in performance management and sales. The homepage leads with AI workflows and human control. Keep the earlier performance-scoring product distinct from the current investigation prototype; do not imply measured safety or validation outcomes.

- User clarification, 21 November 2026: do not describe Reza as Zevian's founder on any page, including archives; it was more of a project. Use "Product designer" for the role. Where a project-type label is needed, use "My product/startup" (Reza, 28 December 2026; replaces "Independent project"). References to Jayga's and Purno's own founders stay. The hero now reads as 0-to-1 B2B and AI product work, naming Zevian, Jayga (UNDP partner), Orderific's markets and Purno's funders. Jayga stays "led product" until a co-founder role or $15K MRR is confirmed.

- User confirmation, 5 November 2026: Orderific was a global product spanning MENA markets, the US, the UK and India. Its homepage description states this market scope while retaining the measured development-time and onboarding comparisons.

- User confirmation, 5 November 2026: Jayga was a UNDP partner, and UNDP was its only client. Purno received funding from Antler and Orange Corners. Homepage evidence lines show "UNDP partner · 3× projected revenue" for Jayga and "Funded by Antler + Orange Corners" for Purno. Jayga's revenue figure remains a projection.

- `/crypto-onboarding` is a Crypto.com onboarding redesign exercise, linked as a compact row under Other work. It reuses the live case system and unmodified Figma screen exports from file `7RaNmBNxyonaXduNGPBs8q`, section `12:804`. A review of 11 platforms informed the redesign. Two early guided sessions involved experienced participants. P01 identified his stage but could not fully recall what remained; P02 felt more confident and preferred earlier nationality collection after explanation. The expectations screen added limited value for these participants. Nationality moved earlier and three follow-up screens were removed; adding the expectations screen leaves two fewer screens overall, with the required checks retained. Coinbase informed the overview; Solflare informed security explanations. AI supported research, early generation and documentation, followed by manual refinement. A 30% satisfaction increase is a target; lower abandonment is an unmeasured hypothesis. Do not describe this exercise as shipped Crypto.com work or invent additional participant findings. No archive version exists for this new case.

- Hiring-focused update, 30 October 2026: Reza is seeking full-time product designer roles. The shared homepage leads with B2B and AI product design and keeps project order Orderific, Zevian, Purno, Jayga (Zevian moved to second on 23 November 2026). Main cases use a sticky left contents navigation with short topic labels and a current-section indicator; at 1000px and below it becomes a sticky, horizontally scrollable row. Keep the section headings short and explanations in the body. Purno's contract engagement is May 2024–May 2025; the featured design scope is three months in 2024. Jayga's confirmed team is four engineers and the founder, with Reza as product lead. Keep archive pages unchanged.
- Purno's user-confirmed quantity rule is packs/units for packaged goods and kg for loose goods. `PurnoQuantityExample` demonstrates this correction as a retrospective interaction example, not measured or shipped evidence. Keep the original supplied quantity image unchanged and expandable inside a closed original-exploration disclosure.
- The user removed the header CV link and the homepage hero availability line. The site has no CV download. Do not restore any of these.
- Zevian's earlier-prototype carousel uses Outfit, regular weight and grey supporting text (`#868686`). Titles remain black; reserve black for important headings and outcome text. Keep caption titles at 20px, supporting text at 16px and secondary notes at 16px.
- Orderific's component section uses the supplied four-card `public/orderific/components.png` export in a horizontally scrollable, expandable display. Its Interfaces section uses the supplied dashboard, table, Loyalty, QRcode and pricing images in `InkInterfaceCarousel`: manual arrows, text pills, keyboard arrows/Home/End and swipe, larger full uncropped expandable images on a subtle borderless background, 20px titles and 16px supporting text. Slide changes are immediate, without an ink-reveal or click transition. Do not add autoplay or remote Framer dependencies. The prior two form crops are replaced only on `/orderific`; archive and product routes remain intact.
- Homepage routes now use the same ambient background as case studies, with a shared `#f2f2f2` base (about 5% grey). Purno's interface images use a subtle `#e7e7e7` border drawn over their display wrappers; keep supplied image files unchanged. Mobile case navigation matches this grey background.

- The homepage Other work section has three compact linked rows: Crypto.com onboarding, Zevian HRMS and AI workflows. Each shows the work, three keywords and evidence. HRMS shows the user-supplied 25k+ Dribbble views, with the Dribbble link inside its case study. Portfolio is no longer listed on the homepage; its existing route stays available.
- A GitHub block sits between Other work and the footer: the GitHub logo, the user-supplied "31 projects across frontend and backend" and a "GitHub →" link on one line, then a smaller grey summary of 2–3 lines. Keep the summary limited to the documented stack (React, SQL, Supabase, automation and tests).

- The Figma file HTGPw4wOrTMg6yLfIgRfnL is the visual authority for the new homepage (1:2), Zevian case (9:178), Jayga case (32:110), Purno case (52:834), and Orderific case (27:1114).
- `/orderific` retains the content order from Figma node 27:1114. The user authorised audit fixes on 30 October 2026: correct spelling, punctuation and unclear sentences, and add the existing component-playground and token-governance images to support the claims. Preserve project meaning. Keep the wide LTR/RTL image pair horizontally scrollable and every evidence image expandable. The prior case remains at `/archive/orderific`; `/product/orderific` retains its product case.
- `/`, `/design`, and `/product` render the same new homepage: Orderific, Zevian, Purno, Jayga. The image, image-to-text spacing and all text form one native card link and hover area. Zevian uses the earlier `/zevian/demo-loop.mp4` video without play/pause controls; reduced motion pauses playback. Orderific reuses the moving `Or-C1.png`–`Or-C4.png` component cards, drag/swipe, keyboard arrows, Space to pause, hover/focus pause and expandable images. All outer cover heights stay aligned.
- `/purno` uses the new Figma case, with Purno-specific introduction and scope in place of the copied Orderific introduction. The user confirmed the ~20% faster transaction-time figure is an estimate; label it as an estimate and do not present it as measured. The original case remains at `/archive/purno`, and `/product/purno` keeps its existing product case.
- The new pages use an almost-white grey background (`#fafafa`), Outfit, and the exact supplied Figma assets under `public/figma/`. Keep screen assets unchanged so their white surfaces remain distinct from the page. Responsive reading layouts stack on mobile; fixed diagram coordinates are preserved inside ResponsiveArtifact.
- All other live routes use this same system: `/about`, `/ai-workflows`, `/sprint`, `/zevian-hrms`, `/portfolio`, and the four `/product/<project>` cases. They retain their full story and supplied evidence, use shared `PortfolioHeader` and `PortfolioFooter`, and load scoped rules from `src/secondary-pages.css`. `LegacyPortfolio.App` receives `modern` only for live pages. Archive routes keep the earlier typography, colours, navigation and layouts. Zevian's live product case uses a top details row instead of the old sticky sidebar.
- Homepage covers have 8px corners. A cursor-following black pill changes after one second to blue; labels show role then focus: Zevian Product Designer → Discovery & Prototyping, Jayga Product Lead → Workflows & Interface Design, Orderific Product Designer → Design Systems, Purno Product Designer → POS Design. Keep the pill inside the viewport and inside its card on the right. Position it relative to its card, not with `position:fixed`, because the card reveal animation shifts fixed children. Keyboard focus uses a position near the cover; Escape dismisses it. Tooltips must not block cover controls, mouse clicks must not leave them behind, and reduced motion disables fades.
- Homepage and case code: `src/PortfolioHome.jsx`, `src/PortfolioShared.jsx`, `src/portfolio.css`, and `src/figma/`. The root `index.html` remains the Vite entry; the build generates complete route HTML.
- The prior source, including uncommitted edits, is saved in `archive/portfolio-before-2026-10-15/`. Its live implementation is retained in `src/LegacyPortfolio.jsx`.
- Previous homepages are at `/archive`, `/archive/design`, and `/archive/product`. Old case pages can be viewed at `/archive/<original route>`. Other existing routes remain available. Archive links return to the current portfolio.
- Project facts and evidence limits below still apply; previous homepage-specific visual rules below describe the archived version.

## Previous portfolio routes

- `/` is a two-link entry page for `/product` and `/design`.
- `/design` keeps the original design homepage and four-cover layout. Its cover order is Zevian, Orderific, Jayga and Purno. A short, full-width AI workflows teaser follows the main covers, then an Other work section shows Zevian HRMS and Portfolio as image cards. The HRMS card uses the work-policy crop.
- `/design` metric lines show Zevian's 10+ discovery conversations and React prototype; Jayga's modelled ~3× revenue per m² and leadership of four engineers; and Purno's $10K seed funding and cross-platform POS. The user confirmed four engineers and the founder on 30 October 2026; older five-engineer references are superseded for live pages.
- `/product` has four covers in this order: Jayga, Zevian, Orderific and Purno. Jayga is marked as the featured project. There is no Other work section.
- The `/product` hero leads with Product Manager and mentions design once as a design-led approach in supporting copy. Keep `/design` clearly design-focused.
- `/product/jayga`, `/product/zevian`, `/product/purno` and `/product/orderific` put outcomes before process while preserving design decisions and process flows. Do not show a Jayga deferred section.
- `/product/purno` preserves the full Purno design story. `/product/zevian` preserves the full investigation flow and two-stage evolution. `/product/orderific` starts with the measured handover and onboarding comparisons, then covers the first seven months of systems, RTL, audits, hiring and team guidance before the later interface-to-data mapping phase. It shows component properties, documentation, the selected dark-mode Figma frame with its name, LTR/RTL and light/dark examples. Keep images expandable and their claims specific.
- Orderific was one omnichannel restaurant management platform with six connected apps, not HRMS work. Five apps are currently named: BMS (the main brand management system), CP (MCP), MSP kitchen management, WSP delivery tracking and WCP Smartmenu payments. Do not invent the sixth name. Device views were BMS desktop/tablet, CP (MCP) tablet/mobile, MSP desktop/tablet, WSP desktop/tablet/mobile and WCP Smartmenu desktop/tablet. BMS also supported light/dark modes and English LTR/Arabic RTL; do not imply that every app had those modes. Reza's main work was design systems, standard file and frame naming, and documentation that prepared files for automated development. The 28% development-time result came from a before-and-after handover comparison. The onboarding-time comparison was between Reza's own onboarding and that of new hires after he wrote the Figma guide. Do not present the later field-to-data mapping as the whole project.
- Product homepage project descriptions have at most three text lines: up to two for the work and one regular-weight metric line. Jayga's ~3× revenue figure is a modelled potential, not a realised result.
- The earlier product cards report two paying Zevian customers, a 28% Orderific development-time reduction and half the onboarding time, and Purno's seed-funding figure. Keep the Zevian customer count distinct from validation of its current prototype. Earlier eight-person/five-engineer Jayga claims are superseded by the user's confirmation of four engineers and the founder; live pages use that team context.
- Purno's card variants are design explorations. Moderated testing did not happen; do not claim a measured transaction-speed improvement. Zevian's earlier evaluation prototype uses one borderless ticker row of large expandable KPI, report, dashboard and Ask AI images, labelled "Earlier prototype: employee scoring", plus a link to the archived case study. Support drag, arrow keys, Space to pause, hover/focus pause and a static, horizontally scrollable row for reduced motion. The current section is labelled "Current: investigation and diagnosis". Keep these separate from Zevian HRMS.
- Jayga ran from November 2023 to August 2025. The storage case shown here is a four-month scope in 2024; keep those dates distinct. The product case reuses the full design-case layout with product-focused copy, research, journey mapping, prioritisation, grid rules and delivery decisions.
- The original `/jayga`, `/zevian`, `/purno` and `/orderific` design cases remain available.

## Commands

- Install dependencies: `npm install`
- Start development: `npm run dev`
- Verify production: `npm run build`

## Source of truth

- Routing and metadata: `src/main.jsx`; new case content in `src/figma/`, retained stories and archive content in `src/LegacyPortfolio.jsx`
- Active design system: `src/portfolio.css`, `src/PortfolioShared.jsx` and `src/secondary-pages.css`
- Original layout rules: `src/styles.css` and `src/ZevianCase.css`, with live-page overrides scoped to `.portfolio-secondary`
- Design principles: `DESIGN.md`
- Structured design tokens: `.impeccable/design.json`
- Public project images: `public/<project>/`
- AI-readable site map: `public/llms.txt`

Do not edit `dist/`; it is generated and ignored by Git.

## Implementation rules

- Use B2-level English and concrete product language.
- Keep the warm-paper, ink and signal-lime visual system, with light neutral surfaces around evidence.
- Homepages and project detail pages share calm sentence-case headlines and smaller section titles. Homepage cards omit tag pills; detail pages keep scope tags as plain text. Use neutral narrative panels with small lime markers, and preserve diagram colours and evidence.
- Use three shared case layouts: story sections with one aligned reading column, two-column evidence grids and two-column comparisons. Stack grids on mobile. Preserve product flows and supplied vector diagrams as artifacts within these layouts.
- Jayga and Purno design and product cases keep their original layouts, navigation and image arrangements, while sharing the portfolio's sentence-case headings, body styles, labels, captions and metric typography. The newer shared case layouts, image-height caps and paired-text rules do not apply to them.
- Zevian uses the case-study layout from `mariedvorzak.at/case-studies/multiplicity-pilot/`: a fixed top navigation, a sticky 320px project-details sidebar, a 64px gutter, a 620px reading column and wider image runs. At 900px and below, project details stack above the story. Preserve the portfolio fonts and warm-paper colours. The story remains current product, discovery, current experience, two-stage evolution, then system and build; the product route puts outcomes first. Show raw images without added borders, backgrounds or framing. Use runs of images with brief captions between short text blocks; avoid repeated explanations and numbered notes. Detailed research and AI methods stay in closed accordions. Keep the earlier prototype in its separate borderless single-row archive.
- Keep case-content images at a reasonable height: at most 500px on desktop and 420px on mobile, using contain and the shared image viewer. Vertically centre desktop explanations beside their images. Metric labels sit below their values.
- Use DM Sans for UI and body copy. Use Instrument Serif only as a brief editorial gesture.
- Keep project claims tied to visible evidence. Do not invent metrics, customers, research findings, or outcomes.
- Keep all interactions keyboard accessible and support reduced motion.
- Test desktop and mobile layouts after interface changes.
- Reuse `ExpandableImage` for project images that should open in the image viewer. `ImageViewer` handles zoom buttons, click, wheel, pinch, drag and keyboard (+, -, 0, arrows, Escape). Images show a zoom icon on hover or focus, and always on touch screens.
- Add route-specific title and description data to `pageMetadata` when adding a page.
- Update `public/llms.txt` and this file when routes or project meanings change.

## Portfolio PDF evidence

- The Portfolio 2027 PDF adds Jayga's service ecosystem and journey, and Purno's owner app.
- Purno: 2024, three months, product designer and founder. Jayga: 2024, four months, product lead, four engineers and founder (user correction, 30 October 2026).
- Preserve the PDF diagrams exactly as vector artwork, including whitespace, topology and text outlines; adapt their colours to the portfolio design system. The homepage has four complete covers in a 2x2 grid, stacking on mobile. Use the sharp matching Zevian vector cover, high-resolution Orderific RTL/LTR comparison, full Purno cover and original Jayga warehouse photo. Owner-app screens are supplied separately.
- See PORTFOLIO-REVIEW.md for claims that still need supporting evidence. Do not restore Jayga's order-speed headline without confirming its source.

## Work portfolio audience

- Review site copy for employment and client work. The university PDF is a visual reference, not the authority for the website story.
- Keep ownership, decisions, delivery status and evidence distinct. See WORK-PORTFOLIO-REVIEW.md for unresolved story questions.
- Avoid summary lines and overview cards that repeat nearby headings, project descriptions or later evidence. Keep introductions when they add necessary background, scope, decision reasons or evidence limits.
- All homepage covers use the same fixed height per breakpoint and object-fit: cover; crop instead of stretching or changing individual frame heights.
- Orderific's homepage cover contains the supplied `public/Or-C1.png` through `Or-C4.png` cards in `DraggableMarquee`. Keep the outer cover height and project metadata aligned with the other projects; show inner cards fully, support drag/swipe and keyboard arrows, and reuse ExpandableImage. The strip moves slowly by default, pauses on hover or focus, and has no visible controls. Keep keyboard arrows and Space to pause, and disable automatic motion for reduced-motion users. Zevian also autoplays without visible controls; clicking its cover or pressing Enter/Space pauses or plays it.

- Zevian evolution has two stages: evaluation and patterns; investigation and decision. Do not split these back into four versions.
- Zevian's current React prototype was built with Claude Code and Codex and iterated on manager feedback. It remains in development, with CRM and outreach integration work to find sales-pipeline issues; no public link is supplied for it. `https://demo.zevian.co/dashboard` shows the earlier employee-scoring prototype. Its archived case study is at `https://rezaalhasan.netlify.app/zevian`.
- Keep Zevian's detailed AI methods inside closed native accordions, with a short visible summary for each stage. Earlier build: shadcn and Datadog libraries, SQL scripts, Supabase, production/local/test branches, Antigravity, Codex, Claude Code and automated tests set up with Google's Jules. Current design method: Figma tokens and component-based pages guide the AI build beyond common SaaS dashboard templates.
- Zevian manager feedback is paraphrased: unclear dashboard numbers led to removing the dashboard and narrowing the current workflow; pattern investigation was already part of one manager's job and a bigger problem for another; distrust of AI decisions informed visible evidence and manager control. These are qualitative feedback and design decisions, not measured validation outcomes.
- Zevian research synthesis used Fireflies for interview transcripts, organised in a dedicated Google Drive folder connected to ChatGPT. The discovery section has one closed accordion containing the research method and all feedback-to-design changes, with a short visible summary of both methodology and major changes.
- Purno owner screens use vector assets under public/purno/owner-*.svg; keep them expandable.
- The homepage hero has one canvas particle detail in `src/Particles.jsx`, opening on a grain portrait made from Reza's supplied photo, then cycling through Tangled path and Clear flow. The portrait uses sampled ink dots from `src/portrait-points.json`. It sits beside the headline on desktop and below the supporting copy on smaller screens, without a visible hint or selected-work hero button. On first entering view, the dots fade in and gather into the portrait over about 1.5 seconds. After that, it moves only on interaction, supports keyboard shape changes and stays static for reduced motion, which also skips the entrance animation.

## Product design sprint page

- `/sprint` is the service-focused destination for founders and product leaders; the homepage remains the work portfolio.
- Keep one dominant sprint contact action, compact evidence from Zevian, Purno and Jayga, and a short post-sprint partnership note.
- Keep the sprint scope and starting price clear. Do not imply that prototype or design evidence proves shipped product outcomes.
- The sprint hero uses the Zevian demo video with a pause control. Show Purno screens at full height. Use Jayga's desktop grid-assignment image as the main proof, with the mobile view beside it only when space allows.

## Zevian targeted case update 30 October 2026
- Live `/zevian` keeps the image-first Figma layout. A scoped `src/figma/zevian-updates.css` adds two image-led decisions from the earlier evaluation product: KPI setup and dashboard hierarchy. Keep them labelled as earlier work and separate from current investigation validation.
- The earlier prototype on `/zevian` and `/product/zevian` uses the custom `EvidenceSlider`: four expandable KPI, report, dashboard and Ask AI images, each with an explanation. Use arrows, named screen pills, keyboard arrows/Home/End and swipe; no autoplay, click animation or wheel/scroll-driven slide changes. Match the Orderific interface viewer with larger centred images on a subtle borderless background, 20px titles and 16px supporting text. Archive routes retain the original gallery.
- Two paying customers and payment/email integrations belong to the earlier scoring product. The current investigation workflow remains a prototype. Its ending states the next learning question without claiming measured validation.
