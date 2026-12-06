import { useNavigate } from 'react-router-dom';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { ROUTES } from '@/shared/constants/routes';

const transactions = [
  ['05 Dec 2026', 'UPI payment · Fresh Mart', '− ₹1,240.00', 'Debit'],
  ['03 Dec 2026', 'Salary credit · Acme Technologies', '+ ₹72,500.00', 'Credit'],
  ['01 Dec 2026', 'Electricity bill · MP Online', '− ₹2,180.00', 'Debit'],
  ['28 Nov 2026', 'Interest credit', '+ ₹125.00', 'Credit'],
  ['25 Nov 2026', 'Transfer to Aarav Sharma', '− ₹4,000.00', 'Debit'],
];

/** Displays recent sample activity for the selected savings account. */
export default function RecentTransactionsPage() {
  const navigate = useNavigate();
  return <main className="dashboard container-fluid"><DashboardHeader /><section className="dashboard-content form-page"><button className="back-link" onClick={() => navigate(ROUTES.DASHBOARD)}>← Back to Accounts</button><div className="page-heading"><div><span className="eyebrow">ACCOUNT ACTIVITY</span><h1>Recent Transactions</h1><p>Savings Account · •••• 8443</p></div><strong className="transaction-balance">₹38,088.78 <small>Available balance</small></strong></div><div className="surface-card transactions-card"><div className="transactions-head"><span>Transaction</span><span>Amount</span><span>Status</span></div>{transactions.map(([date, description, amount, type]) => <article className="transaction-row" key={`${date}-${description}`}><span className="transaction-date">{date}</span><strong>{description}</strong><b className={type === 'Credit' ? 'credit' : 'debit'}>{amount}</b><span className="status-pill">Successful</span></article>)}</div></section></main>;
}
