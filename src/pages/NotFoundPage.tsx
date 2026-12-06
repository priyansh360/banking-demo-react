import { Link } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';

/** Shows a friendly message when no application route matches. */
export default function NotFoundPage() { return <main className="auth-page"><section className="auth-card"><span className="eyebrow">PAGE NOT FOUND</span><h1>We couldn’t find that page</h1><p>Return to your banking dashboard and try again.</p><Link className="btn btn-primary" to={ROUTES.DASHBOARD}>Go to dashboard</Link></section></main>; }
