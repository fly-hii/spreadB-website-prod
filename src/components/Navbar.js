'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import './Navbar.css';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on navigation or resizing
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <header className={`navbar ${scrolled || isOpen ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link href="/" className="logo" onClick={closeMenu}>
          <div className="logo-text">
            <span className="logo-spread">Spread</span>
            <span className="logo-b">B</span>
            <span className="logo-dot"></span>
          </div>
        </Link>

        {/* Hamburger Toggle */}
        <button
          className={`nav-toggle ${isOpen ? 'nav-toggle-active' : ''}`}
          onClick={toggleMenu}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
        </button>

        <nav className={`nav-links ${isOpen ? 'nav-links-active' : ''}`}>
          <Link href="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`} onClick={closeMenu}>
            Home
          </Link>
          <Link href="/support" className={`nav-link ${pathname === '/support' ? 'active' : ''}`} onClick={closeMenu}>
            Support
          </Link>
          <Link href="/docs" className={`nav-link ${pathname?.startsWith('/docs') ? 'active' : ''}`} onClick={closeMenu}>
            Docs
          </Link>
          <Link href="/privacy-policy" className={`nav-link ${pathname === '/privacy-policy' ? 'active' : ''}`} onClick={closeMenu}>
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className={`nav-link ${pathname === '/terms-and-conditions' ? 'active' : ''}`} onClick={closeMenu}>
            Terms
          </Link>
          <Link href="/docs/download-app" className="nav-cta" onClick={closeMenu}>
            <span className="nav-cta-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </span>
            Download App
          </Link>
        </nav>
      </div>
    </header>
  );
}
