import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import IpoApplicationConfirmation from '@/components/ipo/IpoApplicationConfirmation';
import IpoApplicationForm from '@/components/ipo/IpoApplicationForm';
import { useDashboard } from '@/context/DashboardContext';
import { getIpoApplications, getIpoIssue, saveIpoApplication } from '@/services/ipoService';
import type { IpoApplication, IpoApplicationDraft } from '@/shared/types/ipo';
import { ROUTES } from '@/shared/constants/routes';

/** Handles validation and local demo submission for one IPO issue. */
export default function IpoApplicationPage() {
  const { issueId } = useParams();
  const issue = getIpoIssue(issueId ?? '');
  const navigate = useNavigate();
  const { selectTab } = useDashboard();
  const [draft, setDraft] = useState<IpoApplicationDraft>({ lots: '1', bidPrice: '', consent: false });
  const [errors, setErrors] = useState<Partial<Record<keyof IpoApplicationDraft, string>>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [application, setApplication] = useState<IpoApplication | null>(null);

  /** Returns to the IPO dashboard tab and its in-place page. */
  function returnToIpo() {
    selectTab('ipo');
    navigate(ROUTES.DASHBOARD);
  }

  /** Validates and saves the demo IPO application. */
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!issue) return;
    const nextErrors: Partial<Record<keyof IpoApplicationDraft, string>> = {};
    const lots = Number(draft.lots);
    const bidPrice = Number(draft.bidPrice);
    if (!draft.lots || !Number.isInteger(lots) || lots < 1) nextErrors.lots = 'Enter at least one whole lot.';
    if (!draft.bidPrice || !Number.isFinite(bidPrice) || issue.priceLow === null || issue.priceHigh === null || bidPrice < issue.priceLow || bidPrice > issue.priceHigh) {
      nextErrors.bidPrice = `Enter a bid price within ${issue.priceLabel}.`;
    }
    if (!draft.consent) nextErrors.consent = 'Confirm that you understand this is a demo application.';
    setErrors(nextErrors);
    setSubmitError('');
    if (Object.keys(nextErrors).length > 0) return;

    try {
      if (getIpoApplications().some((item) => item.issueId === issue.id)) {
        setSubmitError('A demo application already exists for this IPO.');
        return;
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Saved demo applications could not be read.');
      return;
    }

    setSubmitting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    try {
      setApplication(saveIpoApplication(issue, draft));
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'The demo application could not be saved.');
    } finally {
      setSubmitting(false);
    }
  }

  if (!issue) {
    return <main className="dashboard container-fluid"><DashboardHeader /><section className="dashboard-content ipo-page"><article className="surface-card ipo-route-error" role="alert"><span className="eyebrow">IPO APPLICATION</span><h1>Issue unavailable</h1><p>This IPO issue does not exist or is no longer available for applications.</p><button type="button" className="btn btn-primary" onClick={returnToIpo}>Return to IPO Center</button></article></section></main>;
  }
  if (issue.status !== 'Open') {
    return <main className="dashboard container-fluid"><DashboardHeader /><section className="dashboard-content ipo-page"><article className="surface-card ipo-route-error" role="alert"><span className="eyebrow">IPO APPLICATION</span><h1>Applications unavailable</h1><p>{issue.company} is {issue.status.toLowerCase()}. Applications are available only while an issue is open.</p><button type="button" className="btn btn-primary" onClick={returnToIpo}>Return to IPO Center</button></article></section></main>;
  }

  return <main className="dashboard container-fluid"><DashboardHeader /><section className="dashboard-content ipo-page">
    <button type="button" className="back-link" onClick={returnToIpo}>← Back to IPO Center</button>
    {application ? <IpoApplicationConfirmation issue={issue} application={application} onReturn={returnToIpo} /> : <IpoApplicationForm issue={issue} draft={draft} errors={errors} submitting={submitting} onChange={(nextDraft) => { setDraft(nextDraft); setSubmitError(''); }} onSubmit={handleSubmit} onCancel={returnToIpo} />}
    {submitError && <p className="form-error ipo-submit-error" role="alert">{submitError}</p>}
  </section></main>;
}
