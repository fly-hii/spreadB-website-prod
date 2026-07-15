'use client';
import React, { useState, useCallback, memo } from 'react';
import {
  Info,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Lightbulb,
  Building2,
  Star,
  MessageSquare,
  Wallet,
  Wand2,
  ClipboardList,
  Rocket,
  Smartphone,
  Zap,
  Lock,
  Key,
  Compass,
  Package,
  Search,
  Inbox,
  FileText,
  Target,
  Landmark,
  Megaphone,
  Users,
  RefreshCw,
  DollarSign,
  Settings,
  HelpCircle,
  Folder,
  Tag,
  ThumbsUp,
  ThumbsDown,
  Globe,
  Server,
  Database,
  CreditCard,
  Bell,
  Sparkles,
  ArrowUpCircle,
  Check,
  Minus,
  Clock,
  Hash,
  Shield,
  Handshake,
} from 'lucide-react';

// ── Emoji → Lucide icon map ──────────────────────────────────────────────────
const EMOJI_MAP = {
  'ℹ️': Info,
  '✅': CheckCircle2,
  '⚠️': AlertTriangle,
  '❌': XCircle,
  '💡': Lightbulb,
  '🏢': Building2,
  '🌟': Star,
  '💬': MessageSquare,
  '💰': Wallet,
  '🪄': Wand2,
  '📋': ClipboardList,
  '🚀': Rocket,
  '📱': Smartphone,
  '⚡': Zap,
  '🔐': Lock,
  '🔑': Key,
  '🧭': Compass,
  '📦': Package,
  '🔍': Search,
  '📩': Inbox,
  '📝': FileText,
  '🎯': Target,
  '🏦': Landmark,
  '📄': FileText,
  '📣': Megaphone,
  '👥': Users,
  '🔄': RefreshCw,
  '💸': DollarSign,
  '⚙️': Settings,
  '🔒': Lock,
  '❓': HelpCircle,
  '📂': Folder,
  '🏷️': Tag,
  '👍': ThumbsUp,
  '👎': ThumbsDown,
  '🌐': Globe,
  '🖥️': Server,
  '🗄️': Database,
  '💳': CreditCard,
  '🔔': Bell,
  '✨': Sparkles,
  '⬆️': ArrowUpCircle,
  '⏰': Clock,
  '🔢': Hash,
  '🛡️': Shield,
  '🤝': Handshake,
};

export const EmojiIcon = memo(function EmojiIcon({ emoji, size = 20, className, style, ...props }) {
  const IconComp = EMOJI_MAP[emoji];
  if (IconComp) {
    return <IconComp size={size} className={className} style={{ flexShrink: 0, ...style }} {...props} />;
  }
  return <span className={className} style={style} {...props}>{emoji}</span>;
});

// ── Headings ─────────────────────────────────────────────────────────────────
export const H1 = memo(function H1({ id, children, style }) {
  return <h1 id={id} className="doc-h1" style={{ scrollMarginTop: '80px', ...style }}>{children}</h1>;
});
export const H2 = memo(function H2({ id, children, style }) {
  return <h2 id={id} className="doc-h2" style={{ scrollMarginTop: '80px', ...style }}>{children}</h2>;
});
export const H3 = memo(function H3({ id, children, style }) {
  return <h3 id={id} className="doc-h3" style={{ scrollMarginTop: '80px', ...style }}>{children}</h3>;
});

// ── Callout ───────────────────────────────────────────────────────────────────
const CALLOUT_CONFIG = {
  info:    { icon: 'ℹ️', cls: 'callout-info' },
  success: { icon: '✅', cls: 'callout-success' },
  warning: { icon: '⚠️', cls: 'callout-warning' },
  error:   { icon: '❌', cls: 'callout-error' },
  tip:     { icon: '💡', cls: 'callout-tip' },
};

export const Callout = memo(function Callout({ type = 'info', title, children }) {
  const c = CALLOUT_CONFIG[type] ?? CALLOUT_CONFIG.info;
  return (
    <div className={`callout ${c.cls}`}>
      <div className="callout-header">
        <span className="callout-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
          <EmojiIcon emoji={c.icon} size={18} />
        </span>
        {title && <span className="callout-title">{title}</span>}
      </div>
      <div className="callout-body">{children}</div>
    </div>
  );
});

// ── Code block ───────────────────────────────────────────────────────────────
export function Code({ lang = 'text', children }) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(() => {
    navigator.clipboard?.writeText(String(children).trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [children]);

  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-block-lang">{lang}</span>
        <button className="code-block-copy" onClick={copy}>
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre className="code-block-pre"><code>{String(children).trim()}</code></pre>
    </div>
  );
}

// ── Steps ─────────────────────────────────────────────────────────────────────
export const Steps = memo(function Steps({ steps }) {
  const [checked, setChecked] = useState({});

  const toggle = useCallback((i) => {
    setChecked(prev => ({
      ...prev,
      [i]: !prev[i]
    }));
  }, []);

  return (
    <ol className="doc-steps" style={{ paddingLeft: 0, listStyle: 'none' }}>
      {steps.map((step, i) => {
        const isChecked = !!checked[i];
        return (
          <li
            key={i}
            className={`doc-step ${i === steps.length - 1 ? 'last-step' : ''} ${isChecked ? 'completed' : ''}`}
            onClick={() => toggle(i)}
            style={{
              cursor: 'pointer',
              opacity: isChecked ? 0.65 : 1,
              transition: 'opacity 0.2s ease',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1rem',
              marginBottom: '1rem',
              userSelect: 'none',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              border: '1px solid rgba(226, 232, 240, 0.05)',
              background: isChecked ? 'rgba(45, 139, 117, 0.03)' : 'rgba(255, 255, 255, 0.01)'
            }}
          >
            <div
              className="doc-step-num"
              style={{
                background: isChecked ? 'var(--doc-accent, #2D8B75)' : 'var(--doc-primary, #E8734A)',
                color: '#ffffff',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '600',
                fontSize: '0.85rem',
                flexShrink: 0,
                transition: 'background-color 0.2s ease'
              }}
            >
              {isChecked ? '✓' : i + 1}
            </div>
            <div className="doc-step-body" style={{ flexGrow: 1 }}>
              {step.title && (
                <h4
                  className="doc-step-title"
                  style={{
                    margin: 0,
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: isChecked ? 'var(--doc-text-3)' : 'var(--doc-text-1)',
                    textDecoration: isChecked ? 'line-through' : 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {step.title}
                </h4>
              )}
              <p
                className="doc-step-desc"
                style={{
                  margin: '0.25rem 0 0 0',
                  fontSize: '0.9rem',
                  color: isChecked ? 'var(--doc-text-3)' : 'var(--doc-text-2)',
                  transition: 'all 0.2s ease',
                  lineHeight: '1.4'
                }}
              >
                {step.desc}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
});

// ── API Card ──────────────────────────────────────────────────────────────────
const METHOD_COLORS = {
  GET: '#2D8B75', POST: '#E8734A', PUT: '#C4963A',
  DELETE: '#D94B4B', PATCH: '#4A8FD4',
};

export const ApiCard = memo(function ApiCard({ method, path, desc, params, response }) {
  const color = METHOD_COLORS[method] ?? '#888';
  return (
    <div className="api-card">
      <div className="api-card-header">
        <span className="api-method" style={{ background: `${color}22`, color, borderColor: `${color}44` }}>{method}</span>
        <code className="api-path">{path}</code>
      </div>
      {desc && <p className="api-desc">{desc}</p>}
      {params?.length > 0 && (
        <div className="api-params">
          <p className="api-params-title">Parameters</p>
          <table className="api-table">
            <thead>
              <tr><th>Name</th><th>Type</th><th>Required</th><th>Description</th></tr>
            </thead>
            <tbody>
              {params.map((p, i) => (
                <tr key={i}>
                  <td><code>{p.name}</code></td>
                  <td><span className="api-type">{p.type}</span></td>
                  <td>{p.required ? <span className="api-required">Yes</span> : <span className="api-optional">No</span>}</td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--doc-text-2)' }}>{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {response && <Code lang="json">{response}</Code>}
    </div>
  );
});

// ── Feature Grid ──────────────────────────────────────────────────────────────
export const FeatureGrid = memo(function FeatureGrid({ features }) {
  return (
    <div className="feature-grid">
      {features.map((f, i) => (
        <div key={i} className="feature-item">
          <span className="feature-icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmojiIcon emoji={f.icon} size={22} style={{ color: 'var(--doc-primary)' }} />
          </span>
          <div>
            <h4 className="feature-title">{f.title}</h4>
            <p className="feature-desc">{f.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
});

// ── Badge ─────────────────────────────────────────────────────────────────────
export const Badge = memo(function Badge({ label, color = '#E8734A' }) {
  return (
    <span className="doc-badge" style={{ background: `${color}18`, color, borderColor: `${color}30` }}>
      {label}
    </span>
  );
});

// ── Comparison Table ──────────────────────────────────────────────────────────
export const CompareTable = memo(function CompareTable({ headers, rows }) {
  return (
    <div className="compare-wrap">
      <table className="compare-table">
        <thead>
          <tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} style={{ verticalAlign: 'middle' }}>
                  {cell === true ? (
                    <Check size={16} style={{ color: 'var(--doc-accent)', display: 'inline-block', verticalAlign: 'middle' }} />
                  ) : cell === false ? (
                    <Minus size={16} style={{ color: 'var(--doc-text-3)', display: 'inline-block', verticalAlign: 'middle' }} />
                  ) : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
