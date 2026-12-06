import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';

/** Displays the demo savings account and account actions. */
export default function AccountsPage() {
  const navigate = useNavigate();
  return <section className="dashboard-content" aria-labelledby="accounts-title"><div className="page-heading"><div><span className="eyebrow">YOUR BANKING</span><h1 id="accounts-title">Accounts</h1><p>View your balance and manage your account.</p></div><span className="heading-icon">▣</span></div>
    <div className="account-layout"><article className="surface-card account-card"><div className="account-card__top"><div><span className="account-icon">▣</span><div><h2>Savings Account <span className="masked">•••• 84 43</span></h2><p>PRIYANSH MISHRA</p></div></div><div className="balance"><small>Available balance</small><strong>₹38,088.78</strong></div></div><p className="muted small-note">Branch &amp; IFSC: KHANDWA, HDFC0000912</p><hr /><div className="account-balance-line"><span>Account balance</span><strong>₹38,088.78</strong></div><div className="account-balance-line"><span>Total overdraft <a href="#overdraft">Enable now</a></span><strong>₹0.00</strong></div><div className="card-actions"><button className="btn btn-outline-primary" onClick={() => navigate(ROUTES.ACCOUNT_DETAILS)}>Account Details</button><button className="btn btn-primary" onClick={() => navigate(ROUTES.RECENT_TRANSACTIONS)}>Recent Transactions</button></div></article>
      <article className="surface-card promo-card"><div className="promo-icon">✦</div><div><h2>Open a PPF Account</h2><p>Enjoy tax benefits and long-term wealth growth.</p><button className="btn btn-outline-primary btn-sm">Know more</button></div></article>
      <article className="surface-card networth-card"><span className="networth-logo">MY<br />MONEY</span><div><h2>Your net worth in one place</h2><p>Access linked account balances and investments together.</p><span className="linklike">Go to My Money →</span></div></article>
    </div>
  </section>;
}
