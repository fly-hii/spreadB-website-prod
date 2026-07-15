'use client';
import { useState, useEffect, useRef, useCallback, useMemo, memo } from 'react';
import { useRouter } from 'next/navigation';
import { ALL_DOCS } from '../docsData';
import { Search } from 'lucide-react';

const SearchModal = memo(function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef  = useRef(null);
  const timerRef  = useRef(null);
  const router    = useRouter();

  // Reset state and focus input when modal opens
  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelected(0);
    // Clear any pending timer before setting a new one
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(timerRef.current);
  }, [isOpen]);

  // Memoized search results — avoids re-filtering on unrelated renders
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_DOCS.slice(0, 8);
    return ALL_DOCS.filter(d =>
      d.label.toLowerCase().includes(q) ||
      d.sectionLabel.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [query]);

  // Reset selected index whenever results change
  useEffect(() => { setSelected(0); }, [results]);

  const navigate = useCallback((slug) => {
    router.push(`/docs/${slug}`);
    onClose();
  }, [router, onClose]);

  const handleQueryChange = useCallback((e) => setQuery(e.target.value), []);

  const handleKey = useCallback((e) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelected(s => Math.min(s + 1, results.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelected(s => Math.max(s - 1, 0));
        break;
      case 'Enter':
        if (results[selected]) navigate(results[selected].slug);
        break;
      case 'Escape':
        onClose();
        break;
    }
  }, [results, selected, navigate, onClose]);

  if (!isOpen) return null;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div className="search-modal" onClick={e => e.stopPropagation()} onKeyDown={handleKey}>
        <div className="search-modal-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8734A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            ref={inputRef}
            className="search-modal-input"
            type="text"
            placeholder="Search documentation..."
            value={query}
            onChange={handleQueryChange}
          />
          <kbd className="docs-kbd" onClick={onClose}>Esc</kbd>
        </div>

        <div className="search-modal-body">
          {!query && <p className="search-modal-hint">Recent pages &amp; popular docs</p>}
          {query && results.length === 0 && (
            <div className="search-no-results">
              <Search size={24} style={{ color: 'var(--doc-text-3)', marginBottom: '0.5rem' }} />
              <p>No results for &quot;{query}&quot;</p>
            </div>
          )}
          <ul className="search-results-list">
            {results.map((item, i) => (
              <li key={item.slug}>
                <button
                  className={`search-result-item ${i === selected ? 'selected' : ''}`}
                  onClick={() => navigate(item.slug)}
                  onMouseEnter={() => setSelected(i)}
                >
                  <div className="search-result-left">
                    <span className="search-result-section">{item.sectionLabel}</span>
                    <span className="search-result-label">{item.label}</span>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="search-modal-footer">
          <span className="search-hint-item"><kbd className="docs-kbd-sm">↑↓</kbd> navigate</span>
          <span className="search-hint-item"><kbd className="docs-kbd-sm">↵</kbd> select</span>
          <span className="search-hint-item"><kbd className="docs-kbd-sm">Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
});

export default SearchModal;
