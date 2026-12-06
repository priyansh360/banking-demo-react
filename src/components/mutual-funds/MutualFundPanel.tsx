import type { ReactNode } from 'react';

interface MutualFundPanelProps { title: string; description?: string; step: string; titleId: string; eyebrow?: string; className?: string; children: ReactNode; }

/** Renders a consistent section panel for mutual fund content. */
export default function MutualFundPanel({ title, description, step, titleId, eyebrow, className = '', children }: MutualFundPanelProps) {
  return <section className={`mf-panel ${className}`.trim()} aria-labelledby={titleId}>
    <div className="mf-panel__heading"><div>{eyebrow && <span className="mf-eyebrow">{eyebrow}</span>}<h2 id={titleId}>{title}</h2>{description && <p>{description}</p>}</div><span className="mf-panel__step">{step}</span></div>
    {children}
  </section>;
}
