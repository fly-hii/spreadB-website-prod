'use client';
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import DocsSidebar from './DocsSidebar';
import DocContent from './DocContent';
import TableOfContents from './TableOfContents';
import { DOC_SECTIONS, findDocBySlug } from '../docsData';
import { DOCS_CONTENT } from '../docsContent';
import './docs.css';

export default function DocsLayout({ slug }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeHeading, setActiveHeading] = useState('');

  const layoutRef    = useRef(null);
  const isFirstRender = useRef(true); // skip scroll on direct URL load

  // Memoize expensive lookups — only recompute when slug changes
  const found   = useMemo(() => findDocBySlug(slug),  [slug]);
  const content = useMemo(() => DOCS_CONTENT[slug],   [slug]);
  const headings = useMemo(() => content?.headings ?? [], [content]);

  // Scroll to content area when navigating via sidebar.
  // Exceptions: first page load (direct URL / fresh tab) and the welcome page.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (slug === 'welcome') return;
    layoutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [slug]);

  // Stable handler — debounced via rAF to avoid excessive state updates
  const handleScroll = useCallback(() => {
    if (!headings.length) return;
    for (let i = headings.length - 1; i >= 0; i--) {
      const el = document.getElementById(headings[i].id);
      if (el && el.getBoundingClientRect().top <= 120) {
        setActiveHeading(headings[i].id);
        break;
      }
    }
  }, [headings]);

  useEffect(() => {
    let rafId;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [handleScroll]);

  // Reset active heading when the page changes
  useEffect(() => {
    setActiveHeading('');
  }, [slug]);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const openSidebar  = useCallback(() => setSidebarOpen(true),  []);

  return (
    <div className="docs-root">
      {/* Hero Banner */}
      <section className="legal-hero">
        <div className="legal-hero-orb legal-hero-orb-1" />
        <div className="legal-hero-orb legal-hero-orb-2" />
        <div className="legal-hero-particle lp-1" />
        <div className="legal-hero-particle lp-2" />
        <div className="legal-hero-particle lp-3" />
        <div className="container legal-hero-content">
          <div className="legal-hero-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
            </svg>
            Documentation
          </div>
          <h1 className="legal-hero-title">SpreadB Docs</h1>
          <p className="legal-hero-subtitle">Everything you need to build, manage, and grow on the SpreadB influencer marketing platform.</p>
          <div className="legal-hero-meta">
            <span>Guides &amp; Tutorials</span>
            <span className="legal-hero-divider">·</span>
            <span>Version 1.0</span>
          </div>
        </div>
        <div className="legal-hero-curve">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--doc-bg)"/>
          </svg>
        </div>
      </section>

      <div className="docs-layout" ref={layoutRef}>
        {/* Left Sidebar */}
        <DocsSidebar
          sections={DOC_SECTIONS}
          activeSlug={slug}
          isOpen={sidebarOpen}
          onClose={closeSidebar}
        />

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div className="docs-sidebar-overlay" onClick={closeSidebar} />
        )}

        {/* Main Content */}
        <main className="docs-main">
          {found && (
            <div className="docs-mobile-nav">
              <button
                className="docs-mobile-menu-btn"
                onClick={openSidebar}
                aria-label="Open documentation menu"
                type="button"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              </button>
              <div className="docs-mobile-nav-path">
                <span>{found.section.label}</span>
                <span className="docs-mobile-nav-path-sep">›</span>
                <span className="docs-mobile-nav-path-active">{found.doc.label}</span>
              </div>
            </div>
          )}
          <DocContent slug={slug} found={found} content={content} />
        </main>

        {/* Right TOC */}
        {headings.length > 0 && (
          <TableOfContents headings={headings} activeHeading={activeHeading} />
        )}
      </div>
    </div>
  );
}
