'use client';
import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SearchModal from './SearchModal';
import { DOC_SECTIONS } from '../docsData';
import { EmojiIcon } from './content/DocPrimitives';
import './docs.css';

const QUICK_START = [
  { icon: '🚀', title: 'Getting Started', desc: 'Set up your account, download the app, and take your first steps.', slug: 'welcome', color: '#E8734A' },
  { icon: '🏢', title: 'Brand Owner Guide', desc: 'Create campaigns, review applications, and manage payouts.', slug: 'brand-intro', color: '#4A8FD4' },
  { icon: '🌟', title: 'Influencer Guide', desc: 'Browse campaigns, apply with Sticks, submit work, get paid.', slug: 'influencer-intro', color: '#2D8B75' },
  { icon: '🔄', title: 'Campaign Lifecycle', desc: 'Understand the campaign flow from application to payment.', slug: 'campaign-workflow', color: '#C4963A' },
  { icon: '💰', title: 'Wallet & Payments', desc: 'Payment gateway integration, Sticks currency, withdrawals explained.', slug: 'wallet-overview', color: '#2D8B75' },
  { icon: '🔒', title: 'Security', desc: 'OTP verification, secure wallets, E2E encrypted messaging, privacy.', slug: 'otp-verification', color: '#E8734A' },
];

const POPULAR = [
  { label: 'Create your first campaign', slug: 'create-campaign', icon: '📣' },
  { label: 'Apply for a campaign', slug: 'apply-campaign', icon: '📩' },
  { label: 'What are Sticks?', slug: 'sticks', icon: '🪄' },
  { label: 'Wallet Overview', slug: 'wallet-overview', icon: '💰' },
  { label: 'End-to-End Encryption', slug: 'e2e-encryption', icon: '🔐' },
  { label: 'Campaign Workflow', slug: 'campaign-workflow', icon: '🔄' },
  { label: 'OTP Verification', slug: 'otp-verification', icon: '🔒' },
  { label: 'FAQ', slug: 'faq', icon: '❓' },
];

export default function DocsHome() {
  const [searchOpen, setSearchOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const h = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <div className="docs-root">
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <div className="docs-home">
        {/* ── Hero ── */}
        <div className="docs-home-hero">
          <div className="docs-home-hero-orb docs-home-hero-orb-1" />
          <div className="docs-home-hero-orb docs-home-hero-orb-2" />
          <div className="docs-home-hero-orb docs-home-hero-orb-3" />

          <div className="docs-home-hero-content">
            <div className="docs-home-badge">
              <span className="docs-home-badge-dot" />
              Documentation v1.0 · July 2026
            </div>
            <h1 className="docs-home-title">
              Spread<span style={{ color: '#E8734A' }}>B</span> Docs
            </h1>
            <p className="docs-home-subtitle">
              Everything you need to build, manage, and grow on the SpreadB influencer marketing platform.
              Guides, API reference, tutorials, and more.
            </p>

            <button className="docs-home-search-btn" onClick={() => setSearchOpen(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <span>Search documentation...</span>
              <kbd className="docs-kbd">Ctrl K</kbd>
            </button>

            <div className="docs-home-hero-ctas">
              <Link href="/docs/welcome" className="docs-home-cta-primary">
                Get Started
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </Link>
              <Link href="/docs/brand-intro" className="docs-home-cta-secondary">
                Brand Guide
              </Link>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="docs-home-body">

          {/* ── Quick Start ── */}
          <section className="docs-home-section">
            <div className="docs-home-section-header">
              <h2 className="docs-home-section-title">Quick Start</h2>
              <p className="docs-home-section-desc">Jump right in with these popular starting points</p>
            </div>
            <div className="docs-qs-grid">
              {QUICK_START.map(card => (
                <Link key={card.slug} href={`/docs/${card.slug}`} className="docs-qs-card">
                  <div className="docs-qs-icon-wrap" style={{ background: `${card.color}14`, color: card.color }}>
                    <EmojiIcon emoji={card.icon} size={20} />
                  </div>
                  <div className="docs-qs-body">
                    <h3 className="docs-qs-title">{card.title}</h3>
                    <p className="docs-qs-desc">{card.desc}</p>
                  </div>
                  <span className="docs-qs-arrow" style={{ color: card.color }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Two column: Popular + Browse ── */}
          <div className="docs-home-cols">
            {/* Popular */}
            <section className="docs-home-section">
              <div className="docs-home-section-header">
                <h2 className="docs-home-section-title">Popular Articles</h2>
              </div>
              <div className="docs-popular-list">
                {POPULAR.map(item => (
                  <Link key={item.slug} href={`/docs/${item.slug}`} className="docs-popular-item">
                    <span className="docs-popular-item-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
                      <EmojiIcon emoji={item.icon} size={16} />
                    </span>
                    <span className="docs-popular-item-label">{item.label}</span>
                    <svg className="docs-popular-item-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </Link>
                ))}
              </div>
            </section>

            {/* Browse by section */}
            <section className="docs-home-section">
              <div className="docs-home-section-header">
                <h2 className="docs-home-section-title">Browse by Section</h2>
              </div>
              <div className="docs-browse-grid">
                {DOC_SECTIONS.map(s => (
                  <Link key={s.id} href={`/docs/${s.items[0].slug}`} className="docs-browse-item">
                    <span className="docs-browse-icon" style={{ background: `${s.color}14`, color: s.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <EmojiIcon emoji={s.icon} size={18} />
                    </span>
                    <div className="docs-browse-body">
                      <span className="docs-browse-label">{s.label}</span>
                      <span className="docs-browse-count">{s.items.length} pages</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* ── Stats strip ── */}
          <div className="docs-home-stats-strip">
            {[
              { num: '13', label: 'Sections', icon: '📂' },
              { num: '80+', label: 'Pages', icon: '📄' },
              { num: '7', label: 'API Modules', icon: '⚙️' },
              { num: '2', label: 'User Roles', icon: '👥' },
              { num: 'v1.0', label: 'Version', icon: '🏷️' },
            ].map((s, i) => (
              <div key={i} className="docs-stats-item">
                <span className="docs-stats-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
                  <EmojiIcon emoji={s.icon} size={20} />
                </span>
                <span className="docs-stats-num">{s.num}</span>
                <span className="docs-stats-label">{s.label}</span>
              </div>
            ))}
          </div>

          {/* ── Help footer ── */}
          <div className="docs-home-help">
            <div className="docs-home-help-left">
              <span className="docs-home-help-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
                <EmojiIcon emoji="💬" size={24} />
              </span>
              <div>
                <h3>Need help?</h3>
                <p>Can&apos;t find what you&apos;re looking for? Our support team is ready to help.</p>
              </div>
            </div>
            <div className="docs-home-help-actions">
              <Link href="/support" className="docs-home-help-btn docs-home-help-btn-outline">Visit Support</Link>
              <a href="mailto:support@spreadb.com" className="docs-home-help-btn docs-home-help-btn-primary">Email Us</a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
