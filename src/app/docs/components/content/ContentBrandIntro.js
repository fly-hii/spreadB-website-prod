'use client';
import Link from 'next/link';
import { H1, H2, Callout, EmojiIcon } from './DocPrimitives';
import DocRow from './DocRow';

export default function ContentBrandIntro() {
  return (
    <>
      <H1 id="brand-intro">Introduction</H1>
      <p className="doc-lead">
        Welcome to the Brand Owner Guide, your complete resource for creating successful influencer marketing campaigns using SpreadB.
      </p>

      <DocRow
        src="/images/media__1783341734961.jpg"
        alt="SpreadB Onboarding Brand Owner Screen"
        caption="Selecting Brand Owner role during registration onboarding"
        imageRight={false}
      >
        <H2 id="welcome" style={{ marginTop: 0 }}>Welcome to the Brand Owner Guide</H2>
        <p>
          Whether you&apos;re launching your first campaign or managing multiple brand collaborations, this guide will walk you through every step of the process—from setting up your business profile to selecting influencers, reviewing content, tracking campaign performance, and releasing payments.
        </p>
        <p>
          SpreadB is designed to simplify influencer marketing by providing a secure, transparent, and efficient platform where brands can discover the right creators and manage campaigns with confidence.
        </p>
      </DocRow>

      <H2 id="learn">What You&apos;ll Learn</H2>
      <p>By the end of this guide, you&apos;ll know how to:</p>
      <ul className="doc-list">
        <li>Create and verify your Brand Owner account</li>
        <li>Complete your company profile</li>
        <li>Set up your wallet and payment methods</li>
        <li>Create professional marketing campaigns</li>
        <li>Find and review influencers</li>
        <li>Generate campaign agreements</li>
        <li>Review submitted content</li>
        <li>Release influencer payments</li>
        <li>Monitor campaign performance</li>
        <li>Generate detailed campaign reports</li>
      </ul>

      <H2 id="before-you-begin">Before You Begin</H2>
      <p>Before creating campaigns, make sure you have:</p>
      <ul className="doc-list">
        <li>A verified SpreadB account</li>
        <li>A completed company profile</li>
        <li>A verified business (recommended)</li>
        <li>A funded wallet</li>
        <li>A stable internet connection</li>
      </ul>

      <H2 id="related-guides">Related Guides</H2>
      <div className="doc-related-grid" style={{ marginBottom: '2rem' }}>
        {[
          { slug: 'brand-profile', label: 'Creating Brand Profile', icon: '🏢' },
          { slug: 'wallet-setup', label: 'Wallet Setup', icon: '💰' },
          { slug: 'create-campaign', label: 'Create Campaign', icon: '📣' },
          { slug: 'campaign-analytics', label: 'Campaign Analytics', icon: '📊' },
        ].map(item => (
          <Link key={item.slug} href={`/docs/${item.slug}`} className="doc-related-card">
            <span className="doc-related-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <EmojiIcon emoji={item.icon} size={16} />
            </span>
            <span className="doc-related-label">{item.label}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </Link>
        ))}
      </div>
    </>
  );
}
