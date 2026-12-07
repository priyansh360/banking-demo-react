import type { FormEvent } from 'react';
import type { IpoApplicationDraft, IpoIssue } from '@/shared/types/ipo';

interface IpoApplicationFormProps {
  issue: IpoIssue;
  draft: IpoApplicationDraft;
  errors: Partial<Record<keyof IpoApplicationDraft, string>>;
  submitting: boolean;
  onChange: (draft: IpoApplicationDraft) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}

/** Collects IPO quantity, bid price, and demo consent from a customer. */
export default function IpoApplicationForm({ issue, draft, errors, submitting, onChange, onSubmit, onCancel }: IpoApplicationFormProps) {
  return <form className="surface-card ipo-application-form" onSubmit={onSubmit} noValidate>
    <div className="ipo-application-form__heading"><span className="eyebrow">DEMO APPLICATION</span><h2>Apply for {issue.company}</h2><p>{issue.symbol} · {issue.sector}</p></div>
    <div className="ipo-application-summary"><div><small>Price band</small><strong>{issue.priceLabel}</strong></div><div><small>Lot size</small><strong>{issue.lotLabel}</strong></div><div><small>Issue period</small><strong>{issue.dates}</strong></div></div>
    <div className="ipo-application-field"><label htmlFor="ipo-lots">Number of lots</label>
      <input id="ipo-lots" className="form-control" type="number" min="1" step="1" inputMode="numeric" value={draft.lots} onChange={(event) => onChange({ ...draft, lots: event.target.value })} aria-describedby={errors.lots ? 'ipo-lots-error' : 'ipo-lots-hint'} />
      {errors.lots ? <small id="ipo-lots-error" className="form-error" role="alert">{errors.lots}</small> : <small id="ipo-lots-hint" className="form-hint">Enter a positive whole number of lots.</small>}
    </div>
    <div className="ipo-application-field"><label htmlFor="ipo-bid-price">Bid price per share</label>
      <div className="input-group"><span className="input-group-text">₹</span><input id="ipo-bid-price" className="form-control" type="number" min={issue.priceLow ?? undefined} max={issue.priceHigh ?? undefined} step="1" inputMode="decimal" value={draft.bidPrice} onChange={(event) => onChange({ ...draft, bidPrice: event.target.value })} aria-describedby={errors.bidPrice ? 'ipo-price-error' : 'ipo-price-hint'} /></div>
      {errors.bidPrice ? <small id="ipo-price-error" className="form-error" role="alert">{errors.bidPrice}</small> : <small id="ipo-price-hint" className="form-hint">Choose a price from {issue.priceLabel}.</small>}
    </div>
    <label className="check-label" htmlFor="ipo-consent"><input id="ipo-consent" type="checkbox" checked={draft.consent} onChange={(event) => onChange({ ...draft, consent: event.target.checked })} aria-describedby={errors.consent ? 'ipo-consent-error' : undefined} /> I understand this is an illustrative demo application and not a real IPO order.</label>
    {errors.consent && <p id="ipo-consent-error" className="form-error" role="alert">{errors.consent}</p>}
    <div className="ipo-application-actions"><button type="button" className="btn btn-outline-primary" onClick={onCancel} disabled={submitting}>Cancel</button><button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? 'Submitting demo application…' : 'Submit demo application'}</button></div>
  </form>;
}
