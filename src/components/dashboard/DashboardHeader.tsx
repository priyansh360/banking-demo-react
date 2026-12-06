import { useDashboard } from '@/context/DashboardContext';
import DashboardNav from '@/components/dashboard/DashboardNav';
import ProfileMenu from '@/components/dashboard/ProfileMenu';

/** Renders the banking brand, search and support controls, and navigation. */
export default function DashboardHeader() {
  const { toggleMenu } = useDashboard();
  return <header className="dashboard-chrome">
    <div className="dashboard-masthead">
      <div className="dashboard-brand"><span className="dashboard-brand__mark">B</span><span><strong>Banking Demo</strong><small>PERSONAL BANKING</small></span></div>
      <div className="dashboard-search"><span aria-hidden="true">⌕</span><span>Search accounts, deposits, and transfers</span></div>
      <div className="dashboard-support"><span>?</span> Help &amp; Support</div>
      <ProfileMenu />
      <button className="dashboard-menu-toggle" type="button" onClick={toggleMenu} aria-label="Open navigation">☰</button>
    </div>
    <DashboardNav />
  </header>;
}
