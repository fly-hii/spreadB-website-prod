'use client';
import { H1, H2, Callout, FeatureGrid, Steps } from './DocPrimitives';
import Link from 'next/link';

export default function ContentWelcome() {
  return (
    <>
      <H1 id="welcome">Welcome to SpreadB</H1>
      <p className="doc-lead">
        SpreadB is a premium influencer marketing platform that connects <strong>Brand Owners</strong> with <strong>Influencers</strong> for seamless collaboration, campaign management, and measurable growth.
      </p>

      <Callout type="tip" title="New here?">
        Start with the <Link href="/docs/what-is-spreadb">What is SpreadB?</Link> guide to understand the platform before diving into setup.
      </Callout>

      <H2 id="overview">Overview</H2>
      <p>
        This documentation covers everything from getting started to advanced campaign management. Whether you're a brand looking to run influencer campaigns or an influencer looking to monetize your reach, SpreadB has you covered.
      </p>

      <FeatureGrid features={[
        { icon: '🏢', title: 'Brand Owners', desc: 'Create campaigns, set budgets, review applicants, and manage the full collaboration lifecycle.' },
        { icon: '🌟', title: 'Influencers', desc: 'Browse campaigns, apply with Sticks, submit work, and get paid directly to your wallet.' },
        { icon: '💬', title: 'Messaging', desc: 'Communicate securely with end-to-end encrypted messages built right into the platform.' },
        { icon: '💰', title: 'Wallet & Payments', desc: 'Secure payment gateway — add money, hold funds, release payments, and withdraw earnings.' },
        { icon: '🪄', title: 'Sticks', desc: 'A virtual currency used by influencers to apply for campaigns and boost their applications.' },
        { icon: '📋', title: 'Agreements', desc: 'Auto-generated PDF agreements that both parties sign before collaboration begins.' },
      ]} />

      <H2 id="who-is-this-for">Who is this for?</H2>
      <p>This documentation is designed for:</p>
      <ul className="doc-list">
        <li><strong>Brand Owners</strong> — businesses and marketers wanting to run influencer campaigns</li>
        <li><strong>Influencers</strong> — content creators looking for brand collaboration opportunities</li>
      </ul>

      <H2 id="how-to-use-docs">How to use these docs</H2>
      <Steps steps={[
        { title: 'Choose your role', desc: 'Navigate to the Brand Owner Guide or Influencer Guide based on use case.' },
        { title: 'Follow quick start', desc: 'Use the Quick Start guides to get up and running in minutes without reading everything.' },
        { title: 'Use search', desc: 'Press Ctrl+K at any time to search across all documentation pages instantly.' },
      ]} />

      <H2 id="getting-help">Getting Help</H2>
      <Callout type="info" title="Need support?">
        Visit our <Link href="/support">Support page</Link> or use the in-app AI chat. For technical issues, check the <Link href="/docs/common-errors">Troubleshooting guide</Link>.
      </Callout>
    </>
  );
}
