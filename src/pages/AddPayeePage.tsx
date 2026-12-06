import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Payee } from '@/shared/types/payee';
import { savePayee } from '@/services/payeeService';
import { ROUTES } from '@/shared/constants/routes';
import DashboardHeader from '@/components/dashboard/DashboardHeader';

/** Collects and saves a demo recipient before returning to the payee list. */
export default function AddPayeePage() {
  const [name, setName] = useState(''); const [account, setAccount] = useState(''); const [bank, setBank] = useState(''); const [ifsc, setIfsc] = useState(''); const [error, setError] = useState(''); const navigate = useNavigate();
  /** Checks required payee details and saves the new recipient. */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2) { setError('Enter the payee’s full name.'); return; }
    if (account.trim().length < 6) { setError('Enter an account number with at least 6 digits.'); return; }
    if (!/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(ifsc.trim())) { setError('Enter a valid IFSC code, such as HDFC0001234.'); return; }
    const payee: Payee = { id: crypto.randomUUID(), name: name.trim(), accountNumber: `•••• ${account.slice(-4)}`, bankName: bank.trim() || 'Other Bank', ifsc: ifsc.trim().toUpperCase(), accountType: 'Savings' };
    savePayee(payee); navigate(ROUTES.VIEW_PAYEES);
  }
  return <main className="dashboard container-fluid"><DashboardHeader /><section className="dashboard-content form-page"><button className="back-link" onClick={() => navigate(ROUTES.DASHBOARD)}>← Back to Send Money</button><div className="page-heading"><div><span className="eyebrow">RECIPIENTS</span><h1>Add Payee</h1><p>Add a bank account to your payee list.</p></div></div><form className="surface-card data-form" onSubmit={handleSubmit}><label>Payee full name<input className="form-control" value={name} onChange={(event) => setName(event.target.value)} required /></label><label>Account number<input className="form-control" inputMode="numeric" value={account} onChange={(event) => setAccount(event.target.value.replace(/\D/g, ''))} required /></label><label>Bank name<input className="form-control" value={bank} onChange={(event) => setBank(event.target.value)} required /></label><label>IFSC code<input className="form-control" value={ifsc} onChange={(event) => setIfsc(event.target.value.toUpperCase())} required /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="btn btn-primary">Add Payee</button></form></section></main>;
}
