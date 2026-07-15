'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();

  // Docs pages have their own layout — no shared footer
  if (pathname?.startsWith('/docs')) return null;

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <span className="footer-logo-spread">Spread</span>
            <span className="footer-logo-b">B</span>
            <span className="footer-logo-dot"></span>
          </Link>
          <p className="footer-tagline">Influence · Collaborate · Grow</p>
          <p className="footer-desc">The ultimate platform connecting brands and creators for seamless collaboration.</p>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h4>Legal</h4>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
          <div className="footer-column">
            <h4>Resources</h4>
            <Link href="/docs">Documentation</Link>
            <Link href="/support">Help &amp; Support</Link>
          </div>
          <div className="footer-column">
            <h4>Download</h4>
            <a href="https://apps.apple.com/in/app/spreadb/id6763773938" target="_blank" rel="noopener noreferrer" className="download-link">App Store</a>
            <a href="https://play.google.com/store/apps/details?id=com.spreadb.mobile&hl=en_IN" target="_blank" rel="noopener noreferrer" className="download-link">Google Play</a>
          </div>
          <div className="footer-column">
            <h4>Contact</h4>
            <Link href="/support">Help &amp; Support</Link>
            <a href="mailto:support@spreadb.com">support@spreadb.com</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom container">
        <div className="footer-divider"></div>
        <p>&copy; {currentYear} SpreadB. All rights reserved.</p>
      </div>
    </footer>
  );
}
