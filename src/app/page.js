'use client';

import { useEffect, useRef } from 'react';
import './page.css';

export default function Home() {
  const heroRef = useRef(null);

  useEffect(() => {
    // Parallax mouse tracking on hero
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      const orbs = heroRef.current.querySelectorAll('.orb');
      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 0.4;
        orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="home-container">
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="hero" ref={heroRef}>
        {/* Ambient orbs (like splash screen) */}
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>

        {/* Floating particles */}
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
        <div className="particle p4"></div>
        <div className="particle p5"></div>
        <div className="particle p6"></div>

        {/* Light rays */}
        <div className="light-ray ray-1"></div>
        <div className="light-ray ray-2"></div>

        <div className="container hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              Now Available on iOS &amp; Android
            </div>

            {/* Splash-screen style logo */}
            <h1 className="hero-logo-title">
              <span className="hero-spread">Spread</span>
              <span className="hero-b">B</span>
              <span className="hero-dot-accent"></span>
            </h1>

            <p className="hero-tagline">INFLUENCE · COLLABORATE · GROW</p>

            <p className="hero-subtitle">
              The ultimate platform for influencers and brands to discover campaigns,
              manage collaborations, and grow together — all in one beautifully crafted app.
            </p>

            <div className="download-buttons">
              <a href="https://apps.apple.com/in/app/spreadb/id6763773938" target="_blank" rel="noopener noreferrer" className="store-btn apple-store" id="btn-appstore">
                <svg className="store-icon" viewBox="0 0 384 512" width="22" height="22" fill="currentColor">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                </svg>
                <div className="store-text">
                  <span className="store-sub">Download on the</span>
                  <span className="store-main">App Store</span>
                </div>
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.spreadb.mobile&hl=en_IN" target="_blank" rel="noopener noreferrer" className="store-btn google-play" id="btn-googleplay">
                <svg className="store-icon" viewBox="0 0 512 512" width="22" height="22" fill="currentColor">
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
                </svg>
                <div className="store-text">
                  <span className="store-sub">GET IT ON</span>
                  <span className="store-main">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            {/* Phone mockup */}
            <div className="phone-wrapper">
              <div className="phone-glow"></div>
              <div className="phone-mockup">
                <div className="phone-notch"></div>
                <div className="phone-screen">
                  <div className="screen-header">
                    <div className="screen-header-bar"></div>
                    <div className="screen-header-text"></div>
                  </div>
                  <div className="screen-card card-1">
                    <div className="card-avatar"></div>
                    <div className="card-lines">
                      <div className="card-line line-w80"></div>
                      <div className="card-line line-w60"></div>
                    </div>
                    <div className="card-badge-tag"></div>
                  </div>
                  <div className="screen-card card-2">
                    <div className="card-avatar avatar-gold"></div>
                    <div className="card-lines">
                      <div className="card-line line-w70"></div>
                      <div className="card-line line-w50"></div>
                    </div>
                    <div className="card-badge-tag tag-accent"></div>
                  </div>
                  <div className="screen-card card-3">
                    <div className="card-avatar avatar-teal"></div>
                    <div className="card-lines">
                      <div className="card-line line-w90"></div>
                      <div className="card-line line-w40"></div>
                    </div>
                  </div>
                  <div className="screen-bottom-nav">
                    <div className="nav-item nav-active"></div>
                    <div className="nav-item"></div>
                    <div className="nav-item"></div>
                    <div className="nav-item"></div>
                  </div>
                </div>
              </div>
              {/* Floating badges around phone */}
              <div className="float-badge fb-1">
                <span className="fb-icon">🎯</span>
                <span>Campaign Match</span>
              </div>
              <div className="float-badge fb-2">
                <span className="fb-icon">✨</span>
                <span>New Collab!</span>
              </div>
              <div className="float-badge fb-3">
                <span className="fb-icon">📈</span>
                <span>Growing Fast</span>
              </div>
            </div>
          </div>
        </div>

        {/* Curved section divider */}
        <div className="hero-curve">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" fill="var(--background)"/>
          </svg>
        </div>
      </section>

      {/* ═══════════════ FEATURES ═══════════════ */}
      <section className="features-section container">
        <div className="section-header">
          <span className="section-label">Why SpreadB?</span>
          <h2>Everything You Need to <span className="text-gradient">Succeed</span></h2>
          <p className="section-desc">A complete ecosystem for brands and creators to connect, collaborate, and grow together.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card" id="feature-discover">
            <div className="feature-icon-wrap icon-coral">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <h3>Discover Campaigns</h3>
            <p>Find the perfect brand collaborations that match your unique style, audience, and creative vision.</p>
            <div className="feature-card-shine"></div>
          </div>
          <div className="feature-card" id="feature-manage">
            <div className="feature-icon-wrap icon-gold">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3>Manage &amp; Chat</h3>
            <p>Seamlessly negotiate, chat in real-time, and submit your deliverables all within one beautiful interface.</p>
            <div className="feature-card-shine"></div>
          </div>
          <div className="feature-card" id="feature-grow">
            <div className="feature-icon-wrap icon-teal">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <h3>Grow Together</h3>
            <p>Build lasting relationships with brands, track your performance, and scale your influence organically.</p>
            <div className="feature-card-shine"></div>
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA SECTION ═══════════════ */}
      <section className="cta-section">
        <div className="cta-orb cta-orb-1"></div>
        <div className="cta-orb cta-orb-2"></div>
        <div className="container cta-content">
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of creators and brands already on SpreadB.</p>
          <div className="cta-buttons">
            <a href="https://apps.apple.com/in/app/spreadb/id6763773938" target="_blank" rel="noopener noreferrer" className="btn btn-cta-primary" id="cta-appstore">
              <svg width="20" height="20" viewBox="0 0 384 512" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
              App Store
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.spreadb.mobile&hl=en_IN" target="_blank" rel="noopener noreferrer" className="btn btn-cta-secondary" id="cta-googleplay">
              <svg width="20" height="20" viewBox="0 0 512 512" fill="currentColor"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/></svg>
              Google Play
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
