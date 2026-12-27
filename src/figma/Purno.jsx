// Figma HTGPw4wOrTMg6yLfIgRfnL, node 52:834.
import React from 'react';
import CaseOutcome, { CaseReflection } from '../CaseOutcome';
import { ExpandableImage } from '../LegacyPortfolio';
import { PortfolioHeader, Showcase, ResponsiveArtifact, NextProject, CaseStudyLayout } from '../PortfolioShared';
import PurnoFlow from './PurnoFlow';
import PurnoQuantityExample from './PurnoQuantityExample';
import './purno-flow.css';

function Image({ file, src = `/figma/${file}`, alt, width, height, caption, crop = '', framed = false }) {
  return <figure className={`purno-figure ${framed ? 'purno-framed' : ''}`} style={{ width }}>
    <ResponsiveArtifact width={width} height={height}>
      <ExpandableImage src={src} alt={alt} caption={caption} className="purno-expand" imageClassName={`purno-image ${crop}`}/>
    </ResponsiveArtifact>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

function Heading({ title, children, id }) {
  return <div className="purno-section-heading"><h2 id={id} tabIndex={id ? -1 : undefined}>{title}</h2>{children && <p>{children}</p>}</div>;
}

function Note({ title, children, level = 'h3' }) {
  const Tag = level;
  return <div className="purno-note"><Tag>{title}</Tag><p>{children}</p></div>;
}

export default function Purno() {
  return <div className="new-portfolio">
    <PortfolioHeader/>
    <CaseStudyLayout items={[{ href: '#purno-research', label: 'Research' },{ href: '#purno-product-selection', label: 'Product selection' },{ href: '#purno-payment', label: 'Payments' },{ href: '#purno-scan', label: 'Scanning' },{ href: '#purno-quantity', label: 'Quantity' },{ href: '#purno-owner', label: 'Owner app' }]}>
    <main className="figma-case purno-case">
      <div className="purno-intro">
        <h1>A connected retail system for merchants</h1>
        <p>I designed a retail POS that connects inventory, checkout and payments, with a separate owner experience for sales and business records.</p>
      </div>
      <dl className="purno-details">
        <div><dt>My role</dt><dd>Product Designer</dd></div>
        <div><dt>Owned</dt><dd>Product ecosystem · UX · Interface design</dd></div>
        <div><dt>Scope</dt><dd>Three months in 2024, part of a one-year contract</dd></div>
      </dl>
      <CaseOutcome project="purno"/>
      <Showcase src="/showcase/purno-cover.webp" alt="Purno payment screen and brand cover"/>
      <div className="purno-pair purno-context">
        <Note level="h2" title="Challenge">Connect daily retail tasks in one clear experience for merchants using business software for the first time.</Note>
        <Note level="h2" title="My contribution">I designed the product ecosystem and complete merchant journey, covering onboarding, inventory, checkout, payments, orders and invoicing.</Note>
      </div>
      <ResponsiveArtifact width={640} height={48}>
        <div className="purno-journey" aria-label="Inventory to cart, order, payment and receipt">
          {['Inventory','Cart','Order','Payment','Receipt'].map((label,i) => <span key={label} style={{ left: [0,147,261,383,537][i] }} className={i === 3 ? 'purno-journey-payment' : ''}>{label}</span>)}
          {[116,229,352,500].map((left,i) => <img key={left} src={`/figma/${i % 2 ? 'c9d9b' : 'd1302'}.svg`} alt="" style={{ left }} width="19" height="8"/>)}
        </div>
      </ResponsiveArtifact>
      <hr className="portfolio-divider"/>

      <Heading id="purno-research" title="Research">I compared five POS products and local payment gateways like bKash. The audit informed familiar checkout patterns, shallow navigation and local payment support.</Heading>
      <Image file="81a5e.png" alt="Competitive audit table comparing five POS products and local payment support" width={1076} height={390} crop="purno-audit-crop" caption="Competitive analysis" framed/>
      <div className="purno-pair purno-flow-pair">
        <ResponsiveArtifact width={595} height={603}><PurnoFlow/></ResponsiveArtifact>
        <aside className="purno-callout">The store app handles the sale, from inventory to receipt. The owner app follows what happened: sales, top sellers and payment methods.</aside>
      </div>
      <details className="case-source-artifact">
        <summary>View information architecture and user flows</summary>
        <Showcase src="/showcase/purno-ia.webp" alt="Purno information architecture across payment, cart, products, inventory, scanner and customer"/>
        <Showcase src="/showcase/purno-user-flows.webp" alt="Purno user flows for registration and mobile payment"/>
      </details>
      <div id="purno-product-selection" tabIndex={-1}><Note title="Flatten the category structure">I reduced four nested levels to one visible level, so merchants could browse without moving through each branch.</Note></div>
      <Image file="ab917.png" alt="Purno category structure before and after the redesign" width={1046} height={695.59}/>
      <div className="purno-notes">
        <Note title="Find products during checkout">Merchants need to find an item while serving a customer. I kept search and category filters in the product view.</Note>
        <Note title="Use colour for categories">I replaced emoji chips with text labels and category colours.</Note>
      </div>
      <Image src="/corrected/purno-home.png" alt="Purno home before and after: emoji category chips replaced by text labels and colour-coded product cards, with design callouts" width={1046} height={683.387}/>
      <Note title="Explore the product card">I explored five card directions, each in default and selected states, before choosing the image card with a price tag.</Note>
      <Showcase src="/showcase/purno-card-iterations.webp" alt="Five product card directions in default and selected states"/>
      <hr className="portfolio-divider"/>

      <Heading id="purno-payment" title="Payments">Cash, card and mobile financial services follow the final cart. Split payment sits above the methods because it changes the amount, not the provider.</Heading>
      <div className="purno-image-run purno-payment-run">
        <div className="purno-payment-row">
          <Image file="cb268.png" alt="Purno payment methods, split payment and total" width={351} height={765.882} framed/>
          <Image file="f8076.png" alt="Purno card payment tap or insert screen" width={326.691} height={705} framed/>
          <Image file="232a3.png" alt="Purno card payment PIN entry screen" width={327} height={708.282} framed/>
        </div>
        <p className="purno-caption">The usual payment method is selected first. Card payments use Purno’s POS hardware: tap or insert, enter a PIN, then confirm.</p>
      </div>
      <div className="purno-image-run purno-payment-run">
        <div className="purno-payment-row">
          <Image file="ef7a7.png" alt="Purno QR code payment screen" width={359.522} height={795.263} framed/>
          <Image file="37a4f.png" alt="Purno mobile payment processing screen" width={368.518} height={795.263} framed/>
          <Image file="01e40.png" alt="Purno mobile financial service provider selection" width={356.301} height={795.263} framed/>
        </div>
        <p className="purno-caption">Choose bKash, Nagad, Rocket or upay, generate a Bangla QR code, then wait for payment confirmation.</p>
      </div>
      <hr className="portfolio-divider"/>

      <Heading id="purno-scan" title="Scanning and receipts">Purno connects payments, custom receipts and a barcode scanner directly inside the product.</Heading>
      <Showcase src="/showcase/purno-scanner.webp" alt="Purno barcode scanner before and after, with design callouts" caption="The cart moves behind a basket icon, leaving the camera view clear for the next scan."/>
      <Showcase src="/showcase/purno-transactions.webp" alt="Purno transaction details before and after, beside a printed receipt" caption="Transaction details lead with the total and payment method. The refund and checkout buttons were removed."/>
      <Heading id="purno-quantity" title="Quantity">Packaged goods need a pack choice; loose goods need a weight. The two entry patterns keep that distinction visible.</Heading>
      <PurnoQuantityExample/>
      <details className="case-source-artifact">
        <summary>View original quantity exploration</summary>
        <Image file="75dde.png" alt="Original Purno quantity exploration, including the inconsistent kg label on the packaged-item screen" width={875} height={600.687} caption="The original exploration used kg on the packaged-item control. The example above corrects that unit label without changing this supplied screen."/>
      </details>
      <hr className="portfolio-divider"/>

      <Heading id="purno-owner" title="Owner app">The owner experience brings together sales, top products and payment records, with detail available when a transaction needs checking.</Heading>
      <div className="purno-pair purno-owner-run">
        <Image file="299a1.png" alt="Purno owner daily sales and top products" width={375} height={902} crop="purno-daily-crop" framed/>
        <Image file="afd7b.png" alt="Purno owner transaction details and payment records" width={346.353} height={902.432} framed/>
        <Image file="2d155.png" alt="Purno owner sales report by category" width={374} height={913} crop="purno-report-crop" framed/>
      </div>
      <hr className="portfolio-divider"/>

      <CaseReflection project="purno"/>
      <hr className="portfolio-divider"/>
      <NextProject name="Zevian" href="/zevian"/>
    </main>
    </CaseStudyLayout>
  </div>;
}
