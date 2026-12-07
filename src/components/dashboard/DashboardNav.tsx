import { DASHBOARD_TABS } from '@/shared/constants/navigation';
import { useDashboard } from '@/context/DashboardContext';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';

/** Displays dashboard tabs as a horizontal menu or mobile sidebar. */
export default function DashboardNav() {
  const { activeTabId, isMenuOpen, selectTab, closeMenu } = useDashboard();
  const navigate = useNavigate();
  /** Selects a dashboard tab and leaves any open child page. */
  function handleSelectTab(tabId: string) {
    selectTab(tabId);
    navigate(ROUTES.DASHBOARD);
  }
  return <>
    {isMenuOpen && <button className="nav-backdrop" aria-label="Close navigation" onClick={closeMenu} />}
    <nav className={`dashboard-nav${isMenuOpen ? ' dashboard-nav--open' : ''}`} aria-label="Main navigation">
      <div className="dashboard-nav__mobile-head"><strong>Banking menu</strong><button type="button" onClick={closeMenu} aria-label="Close menu">×</button></div>
      {DASHBOARD_TABS.map((tab) => <button key={tab.id} type="button" className={activeTabId === tab.id ? 'dashboard-nav__link is-active' : 'dashboard-nav__link'} onClick={() => handleSelectTab(tab.id)}>{tab.label}</button>)}
    </nav>
  </>;
}
