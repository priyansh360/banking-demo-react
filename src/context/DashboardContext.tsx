import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { DASHBOARD_TABS } from '@/shared/constants/navigation';
import { dashboardReducer } from '@/context/dashboardReducer';

interface DashboardContextValue { activeTabId: string; isMenuOpen: boolean; selectTab: (tabId: string) => void; toggleMenu: () => void; closeMenu: () => void; }
const DashboardContext = createContext<DashboardContextValue | undefined>(undefined);

/** Provides dashboard navigation and mobile menu state. */
export function DashboardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dashboardReducer, { activeTabId: DASHBOARD_TABS[0]?.id ?? 'accounts', isMenuOpen: false });
  const value = useMemo(() => ({
    ...state,
    selectTab: (tabId: string) => dispatch({ type: 'SELECT_TAB', tabId }),
    toggleMenu: () => dispatch({ type: 'TOGGLE_MENU' }),
    closeMenu: () => dispatch({ type: 'CLOSE_MENU' }),
  }), [state]);
  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

/** Reads dashboard context and throws when used outside its provider. */
export function useDashboard() {
  const value = useContext(DashboardContext);
  if (!value) throw new Error('useDashboard must be used inside DashboardProvider');
  return value;
}
