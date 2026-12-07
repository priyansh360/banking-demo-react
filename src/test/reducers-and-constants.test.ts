import { describe, expect, it } from 'vitest';
import { authReducer } from '@/context/authReducer';
import { dashboardReducer } from '@/context/dashboardReducer';
import { DASHBOARD_TABS } from '@/shared/constants/navigation';
import { ROUTES } from '@/shared/constants/routes';

describe('authentication reducer', () => {
  it('signs in a user', () => {
    expect(authReducer({ user: null }, { type: 'SIGN_IN', user: { name: 'Sam Lee', email: 'sam@example.com' } })).toEqual({
      user: { name: 'Sam Lee', email: 'sam@example.com' },
    });
  });

  it('signs out the current user', () => {
    expect(authReducer({ user: { name: 'Sam Lee', email: 'sam@example.com' } }, { type: 'SIGN_OUT' })).toEqual({ user: null });
  });
});

describe('dashboard reducer', () => {
  const state = { activeTabId: 'accounts', isMenuOpen: true };

  it('selects a tab and closes the mobile menu', () => {
    expect(dashboardReducer(state, { type: 'SELECT_TAB', tabId: 'ipo' })).toEqual({ activeTabId: 'ipo', isMenuOpen: false });
  });

  it('toggles and explicitly closes the mobile menu', () => {
    expect(dashboardReducer(state, { type: 'TOGGLE_MENU' }).isMenuOpen).toBe(false);
    expect(dashboardReducer({ ...state, isMenuOpen: false }, { type: 'TOGGLE_MENU' }).isMenuOpen).toBe(true);
    expect(dashboardReducer(state, { type: 'CLOSE_MENU' }).isMenuOpen).toBe(false);
  });
});

describe('route and navigation constants', () => {
  it('lists the six dashboard sections in order', () => {
    expect(DASHBOARD_TABS.map((tab) => tab.id)).toEqual(['accounts', 'send-money', 'deposits', 'mutual-funds', 'demat', 'ipo']);
  });

  it('builds encoded IPO child routes and exposes protected route paths', () => {
    expect(ROUTES.IPO_APPLICATION('north star')).toBe('/dashboard/ipo/apply/north%20star');
    expect(ROUTES.ACCOUNT_DETAILS).toBe('/dashboard/accounts/details');
    expect(ROUTES.VIEW_PAYEES).toBe('/dashboard/send-money/payees');
  });
});
