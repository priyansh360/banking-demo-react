import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { getPayees } from '@/services/payeeService';
import type { Payee } from '@/shared/types/payee';
import { ROUTES } from '@/shared/constants/routes';

/** Lists the saved demo payees and links to add another. */
export default function ViewPayeesPage() {
  const [payees, setPayees] = useState<Payee[]>([]); const navigate = useNavigate();
  useEffect(() => { setPayees(getPayees()); }, []);
  return <main className="dashboard container-fluid"><DashboardHeader /><section className="dashboard-content form-page"><button className="back-link" onClick={() => navigate(ROUTES.DASHBOARD)}>← Back to Send Money</button><div className="page-heading"><div><span className="eyebrow">RECIPIENTS</span><h1>My Payees</h1><p>Your saved transfer recipients.</p></div><button className="btn btn-primary" onClick={() => navigate(ROUTES.ADD_PAYEE)}>＋ Add Payee</button></div><div className="payee-list">{payees.map((payee) => <article className="surface-card payee-card" key={payee.id}><span className="payee-avatar">{payee.name[0]}</span><div><h2>{payee.name}</h2><p>{payee.bankName} · {payee.accountNumber}</p><small>IFSC: {payee.ifsc}</small></div><span className="verified">✓ Saved</span></article>)}</div>{payees.length === 0 && <p>No payees added yet.</p>}</section></main>;
}
