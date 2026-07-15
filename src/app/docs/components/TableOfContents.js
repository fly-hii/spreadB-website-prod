'use client';
import { useCallback, memo } from 'react';

const TableOfContents = memo(function TableOfContents({ headings, activeHeading }) {
  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const scrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <aside className="docs-toc">
      <div className="docs-toc-inner">
        <p className="docs-toc-title">On this page</p>
        <nav>
          <ul className="docs-toc-list">
            {headings.map(h => (
              <li key={h.id}>
                <button
                  className={`docs-toc-item docs-toc-level-${h.level} ${activeHeading === h.id ? 'active' : ''}`}
                  onClick={() => scrollTo(h.id)}
                >
                  {activeHeading === h.id && <span className="docs-toc-active-bar" />}
                  {h.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="docs-toc-divider" />
        <div className="docs-toc-actions">
          <button className="docs-toc-action" onClick={scrollTop}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15"/>
            </svg>
            Back to top
          </button>
        </div>
      </div>
    </aside>
  );
});

export default TableOfContents;
