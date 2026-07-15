'use client';
import Link from 'next/link';
import { H1, H2, Code, Callout, FeatureGrid, EmojiIcon } from './DocPrimitives';

export default function ContentPlatformOverview() {
  return (
    <>
      <H1 id="platform-overview">Platform Overview</H1>
      <p className="doc-lead">
        SpreadB is an open-source, mobile-first marketplace that connects brands with content creators for direct, secure collaborations. It&apos;s comprehensive, escrow-protected, and built for modern digital campaigns.
      </p>

      <H2 id="introduction">Introduction</H2>
      <p>
        SpreadB is a self-service influencer marketing platform composed of three primary sub-projects working together to deliver a secure, mobile-first marketplace. The platform eliminates intermediate agencies, allowing brands to post campaigns directly and influencers to apply transparently using Sticks.
      </p>
      <p>
        By leveraging dynamic geolocation matching, on-device chat encryption, and automated wallet escrow verification, SpreadB offers a robust ecosystem where brand campaign budgets are protected and influencer payouts are guaranteed.
      </p>
      
      <Callout type="info" title="Secure Escrow Protection">
        SpreadB uses secure payment webhooks for real-time wallet funding. Funds are held in a secure escrow system upon campaign creation and only released once work deliverables are approved by the brand owner.
      </Callout>

      <H2 id="advantages">Advantages of SpreadB</H2>
      <ul className="doc-list" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
        <li style={{ marginBottom: '1rem' }}>
          <strong>Launch quickly:</strong> Brands can set up campaigns and recruit influencers in minutes, skipping complex and expensive agency contract cycles.
        </li>
        <li style={{ marginBottom: '1rem' }}>
          <strong>Escrow safety:</strong> Funds are held securely in the wallet and only released once campaign deliverables are approved by the brand owner.
        </li>
        <li style={{ marginBottom: '1rem' }}>
          <strong>Zero agency fees:</strong> Direct collaboration between brand owners and creators eliminates third-party commission costs.
        </li>
        <li style={{ marginBottom: '1rem' }}>
          <strong>Sticks validation system:</strong> Forces influencers to spend virtual currency to apply, eliminating spam and ensuring only high-intent, qualified applicants.
        </li>
        <li style={{ marginBottom: '1rem' }}>
          <strong>Integrated messaging:</strong> Secure communication channels built right into the platform with on-device AES-256 chat encryption.
        </li>
      </ul>
      <H2 id="start-now">Start Now</H2>
      <p>Get started with SpreadB today through some of these useful resources:</p>
      
      <div className="doc-related-grid">
        {[
          { slug: 'create-account', label: 'Installation', desc: 'Add SpreadB to your device and verify email', icon: '📱' },
          { slug: 'brand-intro', label: 'Brand Owner Guide', desc: 'Learn how to fund wallet & create campaigns', icon: '🏢' },
          { slug: 'influencer-intro', label: 'Influencer Guide', desc: 'Learn how to apply with Sticks & earn money', icon: '🌟' },
          { slug: 'sticks', label: 'Sticks Currency', desc: 'Understand virtual currency & boosts', icon: '🪄' },
          { slug: 'wallet-overview', label: 'Wallet & Payments', desc: 'Configure secure payments & payouts', icon: '💰' },
        ].map(item => (
          <Link key={item.slug} href={`/docs/${item.slug}`} className="doc-related-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '1.25rem', gap: '0.5rem', height: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
              <span className="doc-related-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
                <EmojiIcon emoji={item.icon} size={20} style={{ color: 'var(--doc-primary)' }} />
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--doc-text-3)' }}>
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
            <span className="doc-related-label" style={{ fontWeight: '600', fontSize: '1rem', marginTop: '0.25rem', color: 'var(--doc-text-1)' }}>{item.label}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--doc-text-3)', lineHeight: '1.3' }}>{item.desc}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
