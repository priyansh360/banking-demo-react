import type { MutualFundScheme } from '@/shared/types/mutualFund';

interface MutualFundSchemeOptionProps { scheme: MutualFundScheme; onSelect: (scheme: MutualFundScheme) => void; selected?: boolean; variant?: 'search' | 'directory'; }

/** Renders a selectable scheme row for search and directory results. */
export default function MutualFundSchemeOption({ scheme, onSelect, selected = false, variant = 'search' }: MutualFundSchemeOptionProps) {
  const className = variant === 'search' ? `mf-scheme-result${selected ? ' mf-scheme-result--active' : ''}` : 'mf-directory-option';
  return <button type="button" className={className} onClick={() => onSelect(scheme)}>
    {variant === 'search' && <span className="mf-scheme-result__icon" aria-hidden="true">↗</span>}
    <span className={variant === 'search' ? 'mf-scheme-result__copy' : 'mf-directory-option__name'}><strong>{scheme.schemeName}</strong>{variant === 'search' && <small>Scheme code {scheme.schemeCode}</small>}</span>
    {variant === 'search' ? <span className="mf-scheme-result__arrow" aria-hidden="true">›</span> : <small>{scheme.schemeCode}</small>}
  </button>;
}
