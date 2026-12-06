import { useNavigate } from 'react-router-dom';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { ROUTES } from '@/shared/constants/routes';

/** Shows detailed information for the demo savings account. */
export default function AccountDetailsPage() {
  const navigate = useNavigate();
  return <main className="dashboard container-fluid"><DashboardHeader /><section className="dashboard-content form-page"><button className="back-link" onClick={() => navigate(ROUTES.DASHBOARD)}>← Back to Accounts</button><div className="page-heading"><div><span className="eyebrow">ACCOUNT OVERVIEW</span><h1>Account Details</h1><p>Your savings account information.</p></div></div><article className="surface-card details-card"><div className="details-card__header"><span className="account-icon">▣</span><div><h2>Savings Account</h2><p>Priyansh Mishra · •••• 8443</p></div><strong>₹38,088.78</strong></div><dl className="details-grid"><div><dt>Account holder</dt><dd>Priyansh Mishra</dd></div><div><dt>Account number</dt><dd>•••• •••• 8443</dd></div><div><dt>Account type</dt><dd>Savings</dd></div><div><dt>Branch</dt><dd>Khandwa</dd></div><div><dt>IFSC code</dt><dd>HDFC0000912</dd></div><div><dt>Available balance</dt><dd>₹38,088.78</dd></div><div><dt>Account status</dt><dd><span className="status-pill">Active</span></dd></div><div><dt>Currency</dt><dd>INR</dd></div></dl><button className="btn btn-primary" onClick={() => navigate(ROUTES.RECENT_TRANSACTIONS)}>View Recent Transactions</button></article></section></main>;
}
