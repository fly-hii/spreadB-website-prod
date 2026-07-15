'use client';
import { memo, useCallback, useRef } from 'react';

/**
 * DocRow — Two-column layout with text on one side and a screenshot on the other.
 * Supports left/right image placement via the `imageRight` prop.
 * Images are lazy-loaded with a fade-in transition on load.
 */
const DocRow = memo(function DocRow({ src, alt, caption, imageRight = false, children }) {
  const imgRef = useRef(null);

  const handleLoad = useCallback(() => {
    if (imgRef.current) {
      imgRef.current.classList.add('loaded');
    }
  }, []);

  return (
    <div
      className="doc-content-row"
      style={{ flexDirection: imageRight ? 'row' : 'row-reverse' }}
    >
      <div className="doc-content-row-text">
        {children}
      </div>
      <div className="doc-content-row-image">
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          style={{
            width: '100%',
            borderRadius: '12px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
            border: '1px solid var(--doc-border)',
            display: 'block',
          }}
        />
        {caption && (
          <span
            style={{
              fontSize: '0.85rem',
              color: 'var(--doc-text-2)',
              fontStyle: 'italic',
              textAlign: 'center',
              display: 'block',
              marginTop: '0.5rem',
            }}
          >
            {caption}
          </span>
        )}
      </div>
    </div>
  );
});

export default DocRow;
