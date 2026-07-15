'use client';
import Link from 'next/link';
import { H1, H2, Steps, Callout, CompareTable, EmojiIcon } from './DocPrimitives';

export default function ContentCampaignLifecyclePages({ slug }) {
  switch (slug) {
    case 'campaign-workflow':
      return <CampaignWorkflow />;
    case 'application-workflow':
      return <ApplicationWorkflow />;
    case 'agreement-workflow':
      return <AgreementWorkflow />;
    case 'submission-workflow':
      return <SubmissionWorkflow />;
    case 'payment-workflow':
      return <PaymentWorkflow />;
    default:
      return (
        <div>
          <H1>Campaign Lifecycle</H1>
          <p>Topic content coming soon.</p>
        </div>
      );
  }
}

function CampaignWorkflow() {
  return (
    <>
      <H1 id="campaign-workflow">Campaign Workflow</H1>
      <p className="doc-lead">
        Walk through the complete lifecycle of a campaign on SpreadB, from initial creation by a Brand Owner to final payment release to an Influencer.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        SpreadB automates and protects the entire campaign coordination process. The platform provides full visibility, legal contract generation, escrow payment safety, and media submission loops.
      </p>

      <H2 id="lifecycle-stages">Lifecycle Stages</H2>
      <p>A campaign lifecycle on SpreadB consists of 6 primary stages:</p>
      <div className="doc-info-cards" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="doc-info-card" style={{ borderLeft: '4px solid var(--doc-primary)', background: 'var(--doc-bg-code)', padding: '1rem', borderRadius: '4px' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--doc-text-1)', fontWeight: '600', margin: '0 0 0.5rem 0' }}>
            <EmojiIcon emoji="📣" size={16} /> Stage 1: Campaign Creation
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--doc-text-2)', lineHeight: '1.5', margin: 0 }}>
            Brand sets budget, locations, deliverables, and description. Wallet funds are held in escrow.
          </p>
        </div>
        <div className="doc-info-card" style={{ borderLeft: '4px solid var(--doc-primary)', background: 'var(--doc-bg-code)', padding: '1rem', borderRadius: '4px' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--doc-text-1)', fontWeight: '600', margin: '0 0 0.5rem 0' }}>
            <EmojiIcon emoji="🔍" size={16} /> Stage 2: Creator Discovery
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--doc-text-2)', lineHeight: '1.5', margin: 0 }}>
            Campaign is published. Matching influencers find the campaign in their location-targeted home feeds.
          </p>
        </div>
        <div className="doc-info-card" style={{ borderLeft: '4px solid var(--doc-primary)', background: 'var(--doc-bg-code)', padding: '1rem', borderRadius: '4px' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--doc-text-1)', fontWeight: '600', margin: '0 0 0.5rem 0' }}>
            <EmojiIcon emoji="📩" size={16} /> Stage 3: Application & Selection
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--doc-text-2)', lineHeight: '1.5', margin: 0 }}>
            Creators apply using Sticks and proposals. Brand reviews profiles, follower counts, and boost levels.
          </p>
        </div>
        <div className="doc-info-card" style={{ borderLeft: '4px solid var(--doc-primary)', background: 'var(--doc-bg-code)', padding: '1rem', borderRadius: '4px' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--doc-text-1)', fontWeight: '600', margin: '0 0 0.5rem 0' }}>
            <EmojiIcon emoji="📄" size={16} /> Stage 4: Agreement Signing
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--doc-text-2)', lineHeight: '1.5', margin: 0 }}>
            Upon acceptance, both parties digitally sign an auto-generated PDF contract, unlocking the workspace chat.
          </p>
        </div>
        <div className="doc-info-card" style={{ borderLeft: '4px solid var(--doc-primary)', background: 'var(--doc-bg-code)', padding: '1rem', borderRadius: '4px' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--doc-text-1)', fontWeight: '600', margin: '0 0 0.5rem 0' }}>
            <EmojiIcon emoji="🔄" size={16} /> Stage 5: Submission & Review
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--doc-text-2)', lineHeight: '1.5', margin: 0 }}>
            Influencer creates content and uploads screenshots and live links. Brand reviews or requests revisions.
          </p>
        </div>
        <div className="doc-info-card" style={{ borderLeft: '4px solid var(--doc-primary)', background: 'var(--doc-bg-code)', padding: '1rem', borderRadius: '4px' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--doc-text-1)', fontWeight: '600', margin: '0 0 0.5rem 0' }}>
            <EmojiIcon emoji="💸" size={16} /> Stage 6: Payment Release
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--doc-text-2)', lineHeight: '1.5', margin: 0 }}>
            Brand approves deliverables, instantly transferring the escrowed campaign fee to the creator's wallet.
          </p>
        </div>
      </div>

      <H2 id="stage-1-creation">Stage 1 — Campaign Creation</H2>
      <p>Brand Owners fill in campaign parameters. The total campaign budget is locked immediately in the Brand wallet escrow to protect creators from default payment scenarios.</p>

      <H2 id="stage-2-discovery">Stage 2 — Creator Discovery</H2>
      <p>Eligible influencers find the campaign in their feeds. The sorting is location-targeted, prioritizing campaigns in the influencer&apos;s city and niche categories.</p>

      <H2 id="stage-3-selection">Stage 3 — Application & Selection</H2>
      <p>Influencers spend Sticks to apply. Brands review the applicant pool on their dashboard, sorted by application boost values (highest Sticks spent first).</p>

      <H2 id="stage-4-agreement">Stage 4 — Agreement Signing</H2>
      <p>Once approved, the system generates a campaign contract agreement PDF. Both parties sign this digitally within the app to activate the campaign chat.</p>

      <H2 id="stage-5-review">Stage 5 — Content Submission & Review</H2>
      <p>The influencer creates and publishes the content. They submit proof screenshots and post links via the app. The brand reviews the submitted assets.</p>

      <H2 id="stage-6-release">Stage 6 — Payment Release</H2>
      <p>Brand owner approves the submission. Escrow is immediately credited to the influencer&apos;s wallet available balance. The collaboration is completed successfully.</p>
    </>
  );
}

function ApplicationWorkflow() {
  return (
    <>
      <H1 id="application-workflow">Application Workflow</H1>
      <p className="doc-lead">
        Learn how influencers discover campaigns, spend Sticks to apply, and how brands manage applications.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        The application workflow protects brand owners from spam applications and helps influencers showcase their interest.
      </p>

      <H2 id="process">The Application Process</H2>
      <Steps steps={[
        { title: 'Discovery & Selection', desc: 'Browse the Home feed and pick a campaign matching your profile.' },
        { title: 'Sticks Allocation', desc: 'A base cost of 20 Sticks is allocated to apply. Add optional boost Sticks.' },
        { title: 'Submission of Proposal', desc: 'Write a proposal pitch detailing why you are a good fit.' },
        { title: 'Brand Review', desc: 'Brand reviews profile, pitch, and stats, choosing to accept or reject.' },
      ]} />

      <H2 id="step-1-discovery">Step 1 — Discovery & Selection</H2>
      <p>Influencers use filter chips on their feed to find campaigns matching their niche and location, reviewing details like required Sticks and payout budget.</p>

      <H2 id="step-2-sticks">Step 2 — Sticks Allocation & Boost</H2>
      <p>Influencers allocate Sticks to the application. A base bid is 20 Sticks. Adding boost Sticks increases their application rank on the brand owner&apos;s queue.</p>

      <H2 id="step-3-proposal">Step 3 — Submission of Proposal</H2>
      <p>The influencer inputs their social media stats, follower counts, and writes a proposal message explaining their collaboration concepts.</p>

      <H2 id="step-4-review">Step 4 — Brand Review & Statuses</H2>
      <p>The proposal is sent to the brand owner. The brand owner reviews and moves the application status through the system.</p>

      <H2 id="statuses">Application Statuses</H2>
      <ul className="doc-list">
        <li><strong>Pending:</strong> Proposal submitted, awaiting brand action.</li>
        <li><strong>Shortlisted:</strong> Brand saved the application for final selection.</li>
        <li><strong>Accepted:</strong> Brand approved; agreement contract is generated.</li>
        <li><strong>Rejected:</strong> Application rejected (Sticks are refunded to influencer balance).</li>
      </ul>

      <H2 id="refund-policy">Sticks Refund Policy</H2>
      <Callout type="info" title="Refund Protection">
        To protect influencers, if a brand rejects your application, or if the campaign is closed/cancelled by the brand without acceptances, all allocated application and boost Sticks are refunded back to your account immediately.
      </Callout>
    </>
  );
}

function AgreementWorkflow() {
  return (
    <>
      <H1 id="agreement-workflow">Agreement Workflow</H1>
      <p className="doc-lead">
        Learn how SpreadB compiles legal agreements and collects digital signatures before campaign work starts.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        Before any work deliverables are started, both parties digitally sign a contract. This agreement establishes terms, timelines, and budgets, protecting both brand and influencer.
      </p>

      <H2 id="contract-generation">Contract Generation</H2>
      <p>SpreadB dynamically generates a custom PDF agreement when a brand accepts an influencer application. The terms are mapped directly from the campaign specs.</p>

      <H2 id="step-by-step">Step-by-Step Signing</H2>
      <Steps steps={[
        { title: 'Terms Compilation', desc: 'Backend compiles budget, dates, and deliverables.' },
        { title: 'Brand Acceptance', desc: 'Brand owner initiates contract terms.' },
        { title: 'Influencer Signature', desc: 'Influencer reviews and digitally signs in the app.' },
        { title: 'Cryptographic Storage', desc: 'PDF is signed with device data and uploaded to secure cloud storage.' },
      ]} />

      <H2 id="step-1-terms">Step 1 — Terms Compilation</H2>
      <p>The system auto-fills the agreement template with parameters: brand name, influencer name, category, and deliverables list.</p>

      <H2 id="step-2-brand-accept">Step 2 — Brand Acceptance</H2>
      <p>The brand approves the influencer. This acts as the brand&apos;s digital authorization of the contract terms.</p>

      <H2 id="step-3-influencer-sign">Step 3 — Influencer Signature</H2>
      <p>The influencer receives a notification, opens the agreement document inside their app, reviews all terms, and taps "Sign Agreement".</p>

      <H2 id="step-4-storage">Step 4 — Cryptographic Storage</H2>
      <p>Once signed by both, the final agreement PDF is generated, watermarked, and saved securely in cloud storage, accessible anytime from the application details panel.</p>

      <H2 id="terms-covered">Contract Terms Covered</H2>
      <ul className="doc-list">
        <li><strong>Deliverables:</strong> Exact content list (e.g. 1 Instagram Reel, 2 Stories).</li>
        <li><strong>Payment Terms:</strong> Total INR payout locked in the SpreadB escrow wallet.</li>
        <li><strong>Deadlines:</strong> Exact timeline dates for submission.</li>
        <li><strong>Rights Transfer:</strong> IP permissions for product promotions.</li>
      </ul>
    </>
  );
}

function SubmissionWorkflow() {
  return (
    <>
      <H1 id="submission-workflow">Submission Workflow</H1>
      <p className="doc-lead">
        Learn how influencers submit campaign work proofs and how brand owners review submissions and manage revisions.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        The submission workflow coordinates content delivery and review. All proofs, links, and screenshots are organized inside the campaign detail panel.
      </p>

      <H2 id="steps">Submission Steps</H2>
      <Steps steps={[
        { title: 'Content Creation', desc: 'Influencer creates media assets according to brand voice brief.' },
        { title: 'Upload Proofs', desc: 'Submit live post links and screenshot proofs in the app.' },
        { title: 'Brand Review', desc: 'Brand owner reviews deliverables and verifies guidelines.' },
        { title: 'Revisions', desc: 'Brand approves or requests edits if requirements are missed.' },
      ]} />

      <H2 id="step-1-creation">Step 1 — Content Creation</H2>
      <p>The influencer shoots and edits the required Reels, videos, or posts, ensuring all brand guidelines, mentions, and tags are correctly followed.</p>

      <H2 id="step-2-proofs">Step 2 — Uploading Proofs</H2>
      <p>Once published live on social media, the influencer navigates to SpreadB → My Applications, taps "Submit Work", inputs the live URL, and uploads screenshot proofs.</p>

      <H2 id="step-3-quality">Step 3 — Brand Quality Review</H2>
      <p>The brand owner is notified. They review the uploaded screenshots and open the live URL link directly to verify content quality.</p>

      <H2 id="step-4-revisions">Step 4 — Requesting Revisions</H2>
      <p>If edits are needed, the brand owner rejects the submission with custom revision notes. The influencer receives an alert to edit and re-submit.</p>

      <H2 id="loop">Revision Loop Workflow</H2>
      <Callout type="tip" title="Collaborative Loop">
        SpreadB supports unlimited revision cycles. We recommend using the integrated E2EE workspace chat to discuss required edits before requesting formal revisions.
      </Callout>
    </>
  );
}

function PaymentWorkflow() {
  return (
    <>
      <H1 id="payment-workflow">Payment Workflow</H1>
      <p className="doc-lead">
        Learn how the SpreadB escrow wallet protects budgets and ensures instant, secure influencer payouts.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        Our payment workflow eliminates payment defaults. By holding campaign budgets in escrow, both brands and influencers are protected from start to finish.
      </p>

      <H2 id="escrow">Escrow Protection</H2>
      <p>When a brand publishes a campaign, the total budget is held securely. Influencers are guaranteed that verified work will result in immediate payment.</p>

      <H2 id="flow">The Escrow Flow</H2>
      <Steps steps={[
        { title: 'Deposit & Hold', desc: 'Brand wallet recharges and locks campaign budget.' },
        { title: 'Approval Trigger', desc: 'Brand owner reviews and clicks Approve on content submission.' },
        { title: 'Instant Release', desc: 'Escrow debited and credited directly to influencer wallet.' },
      ]} />

      <H2 id="step-1-deposit">Step 1 — Deposit & Hold</H2>
      <p>During campaign publication, the budget (Budget × Openings) is debited from the brand&apos;s available wallet balance and moved to "Held Balance".</p>

      <H2 id="step-2-trigger">Step 2 — Work Approval Trigger</H2>
      <p>When the creator submits their deliverables and the brand owner clicks "Approve", the system triggers the cryptographic transfer hook.</p>

      <H2 id="step-3-release">Step 3 — Instant Wallet Release</H2>
      <p>The held balance is released: the brand owner&apos;s held account is debited, and the influencer&apos;s available wallet balance is credited immediately.</p>

      <H2 id="security">Security Measures</H2>
      <Callout type="success" title="Financial Safety Standards">
        All payouts are processed using verified secure payout rails. Ledger balances are tamper-proof, requiring signed token payloads from our secure server controllers.
      </Callout>
    </>
  );
}
