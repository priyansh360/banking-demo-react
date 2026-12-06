import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { ROUTES } from '@/shared/constants/routes';

const depositTypes = ['Fixed', 'Recurring', 'Flexi RD'];

/** Collects the details needed to create a demo deposit. */
export default function OpenDepositPage() {
  const [type, setType] = useState('Fixed'); const [amount, setAmount] = useState(''); const [tenure, setTenure] = useState('12'); const [message, setMessage] = useState(''); const navigate = useNavigate();
  /** Validates deposit values and displays a demo confirmation. */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (Number(amount) < 5000) { setMessage('Enter an amount of at least ₹5,000.'); return; }
    setMessage(`${type} deposit request created for ₹${Number(amount).toLocaleString('en-IN')}.`);
  }
  return <main className="dashboard container-fluid"><DashboardHeader /><section className="dashboard-content form-page"><button className="back-link" onClick={() => navigate(ROUTES.DASHBOARD)}>← Back to Deposits</button><div className="page-heading"><div><span className="eyebrow">SAVINGS</span><h1>Open Deposit</h1><p>Enter your deposit details to get started.</p></div></div><form className="surface-card data-form deposit-form" onSubmit={handleSubmit}><div className="step-indicator"><span className="is-active">1 <small>Deposit details</small></span><i /><span>2 <small>Additional details</small></span></div><label>Deposit type<div className="segmented-control">{depositTypes.map((item) => <button type="button" className={type === item ? 'is-active' : ''} key={item} onClick={() => setType(item)}>{item}</button>)}</div></label><label>{type} type<select className="form-select"><option>Regular {type}</option><option>Tax saver</option></select></label><div className="debit-account"><small>Debit from</small><strong>Savings A/C ·•••• 8443</strong><span>Available balance ₹38,088.78</span></div><label>{type === 'Recurring' || type === 'Flexi RD' ? 'Monthly instalment' : 'Deposit amount'}<div className="input-group"><span className="input-group-text">₹</span><input className="form-control" type="number" min="5000" value={amount} onChange={(event) => setAmount(event.target.value)} required /></div><small className="form-hint">Amount should be at least ₹5,000.</small></label><div className="form-two-col"><label>Duration<select className="form-select" value={tenure} onChange={(event) => setTenure(event.target.value)}><option value="6">6 months</option><option value="12">12 months</option><option value="24">24 months</option><option value="36">36 months</option></select></label><div className="rate-display"><small>Rate of interest</small><strong>{type === 'Fixed' ? '7.10' : '6.75'}% p.a.</strong><a href="#rates">View rates</a></div></div><label className="check-label"><input type="checkbox" required /> I have read and agree to the deposit terms.</label>{message && <p className={message.startsWith('Enter') ? 'form-error' : 'success-message'} role="status">{message}</p>}<button className="btn btn-primary">Continue</button></form></section></main>;
}
