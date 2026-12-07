import { useAuth } from '@/context/AuthContext';
import { useDashboard } from '@/context/DashboardContext';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import AccountsPage from '@/pages/AccountsPage';
import SendMoneyPage from '@/pages/SendMoneyPage';
import DepositsPage from '@/pages/DepositsPage';
import MutualFundsPage from '@/pages/MutualFundsPage';
import DematPage from '@/pages/DematPage';
import IpoPage from '@/pages/IpoPage';

/** Shows the dashboard shell and whichever service tab is active. */
export default function DashboardPage() {
  const { user } = useAuth(); const { activeTabId } = useDashboard();
  return <main className="dashboard container-fluid"><DashboardHeader />
    {activeTabId === 'accounts' ? <AccountsPage /> : activeTabId === 'send-money' ? <SendMoneyPage /> : activeTabId === 'deposits' ? <DepositsPage /> : activeTabId === 'mutual-funds' ? <MutualFundsPage /> : activeTabId === 'demat' ? <DematPage /> : activeTabId === 'ipo' ? <IpoPage /> : <section className="dashboard-content"><h1>Welcome, {user?.name}</h1></section>}
  </main>;
}
