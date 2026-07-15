'use client';
import { useState, useEffect, useCallback, useMemo, memo } from 'react';
import Link from 'next/link';

const DocsSidebar = memo(function DocsSidebar({ sections, activeSlug, isOpen, onClose }) {
  const [expanded, setExpanded] = useState({});
  const [search, setSearch] = useState('');

  // Auto-expand the section that contains the active slug
  useEffect(() => {
    const init = {};
    sections.forEach(s => {
      if (s.items.some(i => i.slug === activeSlug)) {
        init[s.id] = true;
      }
    });
    setExpanded(prev => ({ ...prev, ...init }));
  }, [activeSlug, sections]);

  const toggle = useCallback(
    (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] })),
    []
  );

  const handleSearchChange = useCallback(
    (e) => setSearch(e.target.value),
    []
  );

  const clearSearch = useCallback(() => setSearch(''), []);

  // Memoize filtered sections — only recomputes when search or sections change
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sections;
    return sections
      .map(s => ({
        ...s,
        items: s.items.filter(i => i.label.toLowerCase().includes(q)),
      }))
      .filter(s => s.items.length > 0);
  }, [search, sections]);

  return (
    <aside className={`docs-sidebar ${isOpen ? 'docs-sidebar-open' : ''}`}>
      <div className="docs-sidebar-inner">
        {/* Search */}
        <div className="docs-sidebar-search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Filter pages..."
            value={search}
            onChange={handleSearchChange}
            className="docs-sidebar-search-input"
          />
          {search && (
            <button onClick={clearSearch} className="docs-sidebar-clear">✕</button>
          )}
        </div>

        <nav className="docs-sidebar-nav">
          {filtered.map(section => (
            <div key={section.id} className="docs-sidebar-section">
              <button
                className="docs-sidebar-section-btn"
                onClick={() => toggle(section.id)}
                aria-expanded={!!expanded[section.id]}
              >
                <span className="docs-sidebar-section-label">{section.label}</span>
                <svg
                  className={`docs-sidebar-chevron ${expanded[section.id] ? 'expanded' : ''}`}
                  width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>

              {(expanded[section.id] || search) && (
                <ul className="docs-sidebar-items">
                  {section.items.map(item => (
                    <li key={item.slug}>
                      <Link
                        href={`/docs/${item.slug}`}
                        className={`docs-sidebar-item ${item.slug === activeSlug ? 'active' : ''}`}
                        onClick={onClose}
                        scroll={false}
                      >
                        <span
                          className="docs-sidebar-item-indicator"
                          style={{ background: item.slug === activeSlug ? section.color : 'transparent' }}
                        />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>

        <div className="docs-sidebar-footer">
          <Link href="/support" className="docs-sidebar-footer-link">Support</Link>
          <Link href="/" className="docs-sidebar-footer-link">Back to SpreadB</Link>
        </div>
      </div>
    </aside>
  );
});

export default DocsSidebar;
