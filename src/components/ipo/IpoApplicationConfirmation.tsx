import type { IpoApplication, IpoIssue } from '@/shared/types/ipo';

interface IpoApplicationConfirmationProps {
  issue: IpoIssue;
  application: IpoApplication;
  onReturn: () => void;
}

/** Confirms that a demo IPO application was saved locally. */
export default function IpoApplicationConfirmation({ issue, application, onReturn }: IpoApplicationConfirmationProps) {
  return <article className="surface-card ipo-confirmation" role="status">
    <span className="ipo-confirmation__icon" aria-hidden="true">✓</span>
    <span className="eyebrow">DEMO APPLICATION SAVED</span>
    <h1>Application submitted</h1>
    <p>Your illustrative application for <strong>{issue.company}</strong> has been saved.</p>
    <dl><div><dt>Reference</dt><dd>{application.reference}</dd></div><div><dt>Lots</dt><dd>{application.lots}</dd></div><div><dt>Bid price</dt><dd>₹{application.bidPrice}</dd></div><div><dt>Status</dt><dd>Submitted</dd></div></dl>
    <p className="ipo-confirmation__notice">No real IPO application was submitted. No payment or exchange instruction was created.</p>
    <button type="button" className="btn btn-primary" onClick={onReturn}>Return to IPO Center</button>
  </article>;
}
