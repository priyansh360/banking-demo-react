import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '@/context/DashboardContext';
import { getIpoApplications, getIpoIssues } from '@/services/ipoService';
import type { IpoApplication, IpoIssue, IpoStatus } from '@/shared/types/ipo';
import { ROUTES } from '@/shared/constants/routes';

/** Presents demo IPO issues, filters, and a selected issue detail view. */
export default function IpoPage() {
  const [filter, setFilter] = useState<'All' | IpoStatus>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [applications, setApplications] = useState<IpoApplication[]>([]);
  const [applicationError, setApplicationError] = useState('');
  const navigate = useNavigate();
  const { selectTab } = useDashboard();
  const issues = getIpoIssues();
  const visibleIssues = filter === 'All' ? issues : issues.filter((issue) => issue.status === filter);
  const selectedIssue = issues.find((issue) => issue.id === selectedId);
  useEffect(() => {
    /** Loads saved demo applications for the IPO overview. */
    function loadApplications() {
      try {
        setApplications(getIpoApplications());
        setApplicationError('');
      } catch (error) {
        setApplicationError(error instanceof Error ? error.message : 'Saved demo applications could not be loaded.');
      }
    }
    loadApplications();
  }, []);
  /** Opens the application route for an open issue. */
  function applyForIpo(issue: IpoIssue) {
    if (issue.status !== 'Open') return;
    selectTab('ipo');
    navigate(ROUTES.IPO_APPLICATION(issue.id));
  }

  return <section className="dashboard-content ipo-page">
    <div className="ipo-hero">
      <div className="ipo-hero__copy"><span className="eyebrow">PRIMARY MARKET</span><h1>IPO Center</h1><p>Explore public issues, review key dates, and keep track of your applications in one place.</p><div className="ipo-hero__tags"><span>● Live issue updates</span><span>◷ Key dates at a glance</span></div></div>
      <div className="ipo-hero__art" aria-hidden="true"><div className="ipo-art-ring ipo-art-ring--outer" /><div className="ipo-art-ring ipo-art-ring--inner" /><div className="ipo-art-card"><small>MARKET WATCH</small><strong>IPO</strong><span>New opportunities</span><i>↗</i></div><span className="ipo-art-star">✦</span></div>
    </div>

    <div className="ipo-overview" aria-label="IPO overview">
      <article className="surface-card ipo-stat"><span className="ipo-stat__icon is-open">◉</span><div><small>Open now</small><strong>2 issues</strong></div><span className="ipo-stat__trend">● Live</span></article>
      <article className="surface-card ipo-stat"><span className="ipo-stat__icon is-upcoming">◷</span><div><small>Coming soon</small><strong>1 issue</strong></div><span className="ipo-stat__note">Watch list</span></article>
      <article className="surface-card ipo-stat"><span className="ipo-stat__icon is-applications">▤</span><div><small>My applications</small><strong>{applications.length} active</strong></div><span className="ipo-stat__note">{applications.length === 0 ? 'No applications' : `${applications.length} submitted`}</span></article>
    </div>

    <div className="ipo-section-heading"><div><span className="eyebrow">DISCOVER</span><h2>Public issues</h2><p>Browse current and upcoming IPOs.</p></div><div className="ipo-filters" role="group" aria-label="Filter IPOs">{(['All', 'Open', 'Upcoming', 'Closed'] as const).map((item) => <button type="button" key={item} className={filter === item ? 'is-active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div></div>

    <div className="ipo-issue-list">{visibleIssues.map((issue) => <article className="surface-card ipo-issue" key={issue.id}>
      <span className={`ipo-company-mark ipo-company-mark--${issue.accent}`}>{issue.symbol.slice(0, 1)}</span><div className="ipo-issue__company"><div><h3>{issue.company}</h3><span className="ipo-sector">{issue.sector}</span></div><span className={`ipo-status ipo-status--${issue.status.toLowerCase()}`}>{issue.status === 'Open' && <i />} {issue.status}</span></div>
      <div className="ipo-issue__data"><small>Price band</small><strong>{issue.priceLabel}</strong></div><div className="ipo-issue__data"><small>Lot size</small><strong>{issue.lotLabel}</strong></div><div className="ipo-issue__data ipo-issue__dates"><small>Issue dates</small><strong>{issue.dates}</strong></div><button className="ipo-details-button" type="button" aria-expanded={selectedId === issue.id} onClick={() => setSelectedId(selectedId === issue.id ? null : issue.id)}>{selectedId === issue.id ? 'Hide details' : 'View details'} <span aria-hidden="true">{selectedId === issue.id ? '−' : '→'}</span></button>
    </article>)}</div>

    {applicationError && <p className="form-error" role="alert">{applicationError}</p>}
    {selectedIssue && <article className="surface-card ipo-detail-panel"><div><span className="eyebrow">ISSUE DETAILS</span><h2>{selectedIssue.company}</h2><p>{selectedIssue.sector} · {selectedIssue.symbol}</p></div><div className="ipo-detail-grid"><div><small>Price band</small><strong>{selectedIssue.priceLabel}</strong></div><div><small>Minimum application</small><strong>{selectedIssue.lotLabel}</strong></div><div><small>Issue period</small><strong>{selectedIssue.dates}</strong></div><div><small>Listing exchange</small><strong>NSE &amp; BSE</strong></div></div>{selectedIssue.status === 'Open' ? <button className="btn btn-primary" type="button" onClick={() => applyForIpo(selectedIssue)}>Apply in demo</button> : <p className="ipo-closed-note">Applications are available only while an issue is open.</p>}</article>}

    <div className="ipo-info-note"><span aria-hidden="true">i</span><p>IPO names, dates, and price bands shown here are sample demo data. This page does not submit real applications or provide investment advice.</p></div>
  </section>;
}
