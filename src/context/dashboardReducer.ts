export interface DashboardState { activeTabId: string; isMenuOpen: boolean; }
export type DashboardAction = { type: 'SELECT_TAB'; tabId: string } | { type: 'TOGGLE_MENU' } | { type: 'CLOSE_MENU' };

/** Updates the selected dashboard section and mobile menu state. */
export function dashboardReducer(state: DashboardState, action: DashboardAction): DashboardState {
  switch (action.type) {
    case 'SELECT_TAB': return { ...state, activeTabId: action.tabId, isMenuOpen: false };
    case 'TOGGLE_MENU': return { ...state, isMenuOpen: !state.isMenuOpen };
    case 'CLOSE_MENU': return { ...state, isMenuOpen: false };
    default: { const exhaustive: never = action; return exhaustive; }
  }
}
