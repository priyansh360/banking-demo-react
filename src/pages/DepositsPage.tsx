import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';

const depositTabs = ['Fixed Deposits', 'Recurring Deposits', 'Flexi RD', 'Senior Citizens Savings Scheme'];

/** Shows deposit product tabs and the matching informational content. */
export default function DepositsPage() {
  const [activeTab, setActiveTab] = useState<string>(depositTabs[0] ?? 'Fixed Deposits'); const navigate = useNavigate();
  return <section className="dashboard-content" aria-labelledby="deposits-title"><div className="page-heading"><div><span className="eyebrow">SAVE &amp; GROW</span><h1 id="deposits-title">Deposits</h1><p>Choose a deposit that fits your savings plans.</p></div></div>
    <div className="deposit-tabs" role="tablist">{depositTabs.map((tab) => <button key={tab} role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'deposit-tab is-active' : 'deposit-tab'} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>
    <article className="deposit-banner"><span className="deposit-art">✿</span><div><h2>{activeTab === 'Fixed Deposits' ? 'Book a new Deposit instantly!' : `Explore ${activeTab}`}</h2><p>{activeTab === 'Fixed Deposits' ? 'Choose your amount and tenure to start saving.' : 'A flexible way to plan your savings and earn interest.'}</p></div><button className="btn btn-primary" onClick={() => navigate(ROUTES.OPEN_DEPOSIT)}>Open Now</button></article>
    <article className="surface-card insurance-card"><div className="dicgc-logo">DIC<br />GC</div><div><h2>Protecting the interest of all depositors</h2><p>DICGC now covers up to INR 5 Lakhs per depositor per bank.</p><span className="linklike">HDFC Bank is registered with DICGC · Know more</span></div><div className="qr-placeholder" aria-label="QR code placeholder">▦</div></article>
    <article className="surface-card deposit-summary"><h2>{activeTab}</h2><p>No {activeTab.toLowerCase()} are linked yet. Open one to begin.</p><button className="btn btn-outline-primary" onClick={() => navigate(ROUTES.OPEN_DEPOSIT)}>Create a deposit</button></article>
  </section>;
}
