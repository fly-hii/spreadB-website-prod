'use client';
import React, { useState, useEffect, Suspense, lazy, memo, useCallback } from 'react';
import Link from 'next/link';
import { EmojiIcon } from './content/DocPrimitives';

// ── Lazy-loaded content components ──────────────────────────────────────────
const ContentWelcome           = lazy(() => import('./content/ContentWelcome'));
const ContentWhatIsSpreadb     = lazy(() => import('./content/ContentWhatIsSpreadb'));
const ContentPlatformOverview  = lazy(() => import('./content/ContentPlatformOverview'));
const ContentCreateAccount     = lazy(() => import('./content/ContentCreateAccount'));
const ContentDownloadApp       = lazy(() => import('./content/ContentDownloadApp'));
const ContentE2E               = lazy(() => import('./content/ContentE2E'));
const ContentFaq               = lazy(() => import('./content/ContentFaq'));
const ContentGeneric           = lazy(() => import('./content/ContentGeneric'));
const ContentBrandIntro        = lazy(() => import('./content/ContentBrandIntro'));
const ContentInstallAndroid    = lazy(() => import('./content/ContentInstallAndroid'));
const ContentInstallIos        = lazy(() => import('./content/ContentInstallIos'));
const ContentBrandOwnerPages   = lazy(() => import('./content/ContentBrandOwnerPages'));
const ContentWalletPaymentsPages = lazy(() => import('./content/ContentWalletPaymentsPages'));
const ContentCampaignLifecyclePages = lazy(() => import('./content/ContentCampaignLifecyclePages'));
const ContentInfluencerPages   = lazy(() => import('./content/ContentInfluencerPages'));

// ── Slug → component mapping ─────────────────────────────────────────────────
const CONTENT_MAP = {
  welcome:                   ContentWelcome,
  'what-is-spreadb':         ContentWhatIsSpreadb,
  'platform-overview':       ContentPlatformOverview,
  'create-account':          ContentCreateAccount,
  'download-app':            ContentDownloadApp,
  'e2e-encryption':          ContentE2E,
  'campaign-workflow':       ContentCampaignLifecyclePages,
  faq:                       ContentFaq,
  'brand-intro':             ContentBrandIntro,
  'influencer-intro':        ContentInfluencerPages,
  'install-android':         ContentInstallAndroid,
  'install-ios':             ContentInstallIos,
  // Brand Owner Guide
  'brand-profile':           ContentBrandOwnerPages,
  'create-campaign':         ContentBrandOwnerPages,
  'wallet-setup':            ContentBrandOwnerPages,
  'add-bank':                ContentBrandOwnerPages,
  'buy-balance':             ContentBrandOwnerPages,
  'manage-campaign':         ContentBrandOwnerPages,
  'view-applicants':         ContentBrandOwnerPages,
  'accept-influencer':       ContentBrandOwnerPages,
  'generate-agreement':      ContentBrandOwnerPages,
  'release-payment':         ContentBrandOwnerPages,
  'campaign-analytics':      ContentBrandOwnerPages,
  'change-password':         ContentBrandOwnerPages,
  'notifications':           ContentBrandOwnerPages,
  // Wallet & Payments
  'wallet-overview':         ContentWalletPaymentsPages,
  'add-money':               ContentWalletPaymentsPages,
  'payment-gateway':         ContentWalletPaymentsPages,
  'withdraw-funds':          ContentWalletPaymentsPages,
  sticks:                    ContentWalletPaymentsPages,
  'purchase-sticks':         ContentWalletPaymentsPages,
  // Campaign Lifecycle
  'application-workflow':    ContentCampaignLifecyclePages,
  'agreement-workflow':      ContentCampaignLifecyclePages,
  'submission-workflow':     ContentCampaignLifecyclePages,
  'payment-workflow':        ContentCampaignLifecyclePages,
  // Influencer Guide
  'apply-campaign':          ContentInfluencerPages,
  'influencer-profile':      ContentInfluencerPages,
  'verify-account':          ContentInfluencerPages,
  'browse-campaigns':        ContentInfluencerPages,
  'search-campaigns':        ContentInfluencerPages,
  'boost-application':       ContentInfluencerPages,
  'view-applications':       ContentInfluencerPages,
  'accept-agreement':        ContentInfluencerPages,
  'submit-work':             ContentInfluencerPages,
  earnings:                  ContentInfluencerPages,
  'withdraw-money':          ContentInfluencerPages,
};

// ── Loading skeleton shown during lazy-load ──────────────────────────────────
const ContentSkeleton = memo(function ContentSkeleton() {
  return (
    <div className="doc-skeleton" style={{ padding: '2rem 0' }}>
      {[1, 2, 3].map(i => (
        <div key={i} style={{ marginBottom: '1.5rem' }}>
          <div className="doc-skeleton-line" style={{ width: '60%', height: '1.5rem', marginBottom: '0.75rem' }} />
          <div className="doc-skeleton-line" style={{ width: '100%', height: '1rem', marginBottom: '0.4rem' }} />
          <div className="doc-skeleton-line" style={{ width: '85%', height: '1rem' }} />
        </div>
      ))}
    </div>
  );
});

// ── Scroll-progress bar ──────────────────────────────────────────────────────
const ScrollProgress = memo(function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let rafId;
    const h = () => {
      rafId = requestAnimationFrame(() => {
        const el = document.documentElement;
        const s = el.scrollTop || document.body.scrollTop;
        const t = el.scrollHeight - el.clientHeight;
        setPct(t ? Math.min((s / t) * 100, 100) : 0);
      });
    };
    window.addEventListener('scroll', h, { passive: true });
    return () => {
      window.removeEventListener('scroll', h);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <div className="doc-progress-bar" style={{ width: `${pct}%` }} />;
});

// ── Page-helpful feedback ────────────────────────────────────────────────────
const FeedbackSection = memo(function FeedbackSection() {
  const [sent, setSent] = useState(null);

  const handleYes = useCallback(() => setSent('yes'), []);
  const handleNo  = useCallback(() => setSent('no'),  []);

  return (
    <div className="doc-feedback">
      <p className="doc-feedback-title">Was this page helpful?</p>
      {!sent ? (
        <div className="doc-feedback-btns">
          <button className="doc-feedback-btn doc-feedback-yes" onClick={handleYes}>
            <EmojiIcon emoji="👍" size={14} /> Yes
          </button>
          <button className="doc-feedback-btn doc-feedback-no" onClick={handleNo}>
            <EmojiIcon emoji="👎" size={14} /> No
          </button>
        </div>
      ) : (
        <p className="doc-feedback-thanks">
          {sent === 'yes' ? '🙌 Thanks for your feedback!' : "🙏 Thanks — we'll improve this page."}
        </p>
      )}
    </div>
  );
});

// ── Navigation arrows (prev / next) ─────────────────────────────────────────
const NavArrows = memo(function NavArrows({ prev, next }) {
  return (
    <div className="doc-nav-row">
      {prev ? (
        <Link href={`/docs/${prev.slug}`} className="doc-nav-btn doc-nav-prev">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          <div>
            <span className="doc-nav-dir">Previous</span>
            <span className="doc-nav-title">{prev.label}</span>
          </div>
        </Link>
      ) : <div />}
      {next ? (
        <Link href={`/docs/${next.slug}`} className="doc-nav-btn doc-nav-next">
          <div>
            <span className="doc-nav-dir">Next</span>
            <span className="doc-nav-title">{next.label}</span>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </Link>
      ) : <div />}
    </div>
  );
});

// ── Main DocContent ──────────────────────────────────────────────────────────
export default function DocContent({ slug, found, content }) {
  if (!found) {
    return (
      <div className="doc-content-wrap">
        <div className="doc-not-found">
          <span className="doc-not-found-icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmojiIcon emoji="📄" size={48} style={{ color: 'var(--doc-text-3)' }} />
          </span>
          <h2>Page not found</h2>
          <p>This documentation page doesn&apos;t exist yet.</p>
          <Link href="/docs" className="doc-not-found-btn">← Back to Docs</Link>
        </div>
      </div>
    );
  }

  const { doc, section, prev, next } = found;
  const ContentComponent = CONTENT_MAP[slug] || ContentGeneric;

  return (
    <div className="doc-content-wrap">
      <ScrollProgress />

      {/* Breadcrumb */}
      <nav className="doc-breadcrumb">
        <Link href="/docs">Docs</Link>
        <span className="doc-breadcrumb-sep">›</span>
        <span style={{ color: section.color }}>{section.label}</span>
        <span className="doc-breadcrumb-sep">›</span>
        <span>{doc.label}</span>
      </nav>

      {/* Meta bar */}
      {content && (
        <div className="doc-meta-bar">
          <span className="doc-meta-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {content.readTime} read
          </span>
          <span className="doc-meta-sep">·</span>
          <span className="doc-meta-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Updated {content.lastUpdated}
          </span>
        </div>
      )}

      {/* Page content — lazy loaded */}
      <article className="doc-article">
        <Suspense fallback={<ContentSkeleton />}>
          <ContentComponent slug={slug} />
        </Suspense>
      </article>

      <FeedbackSection />
      <NavArrows prev={prev} next={next} />
    </div>
  );
}
