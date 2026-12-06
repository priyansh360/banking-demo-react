import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';

/** Welcomes customers to the mutual funds area and starts fund exploration. */
export default function MutualFundsPage() {
  const navigate = useNavigate();
  return <section className="dashboard-content"><div className="investment-hero"><div><span className="eyebrow">INVESTING</span><h1>Get started with<br />Mutual Funds</h1><p>Explore a simple way to begin investing and work toward your financial goals.</p><button className="btn btn-light" onClick={() => navigate(ROUTES.MUTUAL_FUNDS_EXPLORE)}>Get Started <span aria-hidden="true">→</span></button></div><div className="investment-art" aria-hidden="true"><span>₹</span><i /><b /></div></div><div className="investment-perks"><article className="surface-card"><span>↗</span><div><h2>Explore funds</h2><p>Search across schemes and fund houses.</p></div></article><article className="surface-card"><span>◷</span><div><h2>Follow NAV</h2><p>Review latest values and historical trends.</p></div></article><article className="surface-card"><span>⌕</span><div><h2>Find your fit</h2><p>Compare scheme details before you invest.</p></div></article></div></section>;
}
