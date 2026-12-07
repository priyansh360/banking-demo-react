import { useAuth, AuthProvider } from '@/context/AuthContext';
import { DashboardProvider, useDashboard } from '@/context/DashboardContext';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import DashboardNav from '@/components/dashboard/DashboardNav';
import ProfileMenu from '@/components/dashboard/ProfileMenu';
import MutualFundPanel from '@/components/mutual-funds/MutualFundPanel';
import MutualFundSchemeOption from '@/components/mutual-funds/MutualFundSchemeOption';
import IpoApplicationForm from '@/components/ipo/IpoApplicationForm';
import IpoApplicationConfirmation from '@/components/ipo/IpoApplicationConfirmation';
import type { IpoIssue } from '@/shared/types/ipo';

const issue: IpoIssue = {
  id: 'northstar', company: 'Northstar Technologies', symbol: 'NST', sector: 'Technology', status: 'Open',
  priceLabel: '₹420 – ₹448', priceLow: 420, priceHigh: 448, lotShares: 33, lotLabel: '33 shares', dates: '06 Dec – 09 Dec 2026', accent: 'violet',
};

// Provides the router and shared contexts used by dashboard components.
function renderDashboard(ui: ReactNode) {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <DashboardProvider>{ui}</DashboardProvider>
      </AuthProvider>
    </MemoryRouter>,
  );
}

// Exposes authentication state changes as simple buttons for context tests.
function AuthProbe() {
  const { user, signIn, signOut } = useAuth();
  return <div><span>{user?.name ?? 'Signed out'}</span><button onClick={() => signIn({ name: 'Sam Lee', email: 'sam@example.com' })}>Sign in</button><button onClick={signOut}>Sign out</button></div>;
}

// Exposes dashboard menu state changes as simple buttons for context tests.
function DashboardProbe() {
  const { activeTabId, isMenuOpen, selectTab, toggleMenu, closeMenu } = useDashboard();
  return <div><span>{activeTabId}</span><span>{String(isMenuOpen)}</span><button onClick={() => selectTab('ipo')}>Choose IPO</button><button onClick={toggleMenu}>Toggle</button><button onClick={closeMenu}>Close</button></div>;
}

describe('auth context', () => {
  it('persists sign-in and removes the saved user on sign-out', () => {
    render(<AuthProvider><AuthProbe /></AuthProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText('Sam Lee')).toBeInTheDocument();
    expect(localStorage.getItem('banking-demo-user')).toContain('sam@example.com');
    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    expect(screen.getByText('Signed out')).toBeInTheDocument();
    expect(localStorage.getItem('banking-demo-user')).toBeNull();
  });
});

describe('dashboard context', () => {
  it('selects a section, toggles the menu, and closes it', () => {
    render(<DashboardProvider><DashboardProbe /></DashboardProvider>);
    expect(screen.getByText('accounts')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByText('true')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Choose IPO' }));
    expect(screen.getByText('ipo')).toBeInTheDocument();
    expect(screen.getByText('false')).toBeInTheDocument();
  });
});

describe('dashboard navigation components', () => {
  it('renders all dashboard tabs and selects a tab', () => {
    renderDashboard(<DashboardNav />);
    fireEvent.click(screen.getByRole('button', { name: 'Mutual Funds' }));
    expect(screen.getByRole('button', { name: 'Mutual Funds' })).toHaveClass('is-active');
  });

  it('opens the mobile menu from the dashboard header', () => {
    renderDashboard(<DashboardHeader />);
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toHaveClass('dashboard-nav--open');
    expect(screen.getByRole('button', { name: 'Close navigation' })).toBeInTheDocument();
  });

  it('shows the profile popover and signs out the user', () => {
    localStorage.setItem('banking-demo-user', JSON.stringify({ name: 'Sam Lee', email: 'sam@example.com' }));
    renderDashboard(<ProfileMenu />);
    fireEvent.click(screen.getByRole('button', { name: 'Open profile menu' }));
    expect(screen.getByText('sam@example.com')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    expect(localStorage.getItem('banking-demo-user')).toBeNull();
  });
});

describe('mutual fund components', () => {
  it('renders panel heading, description, and step', () => {
    render(<MutualFundPanel title="Search schemes" description="Find a fund." step="01" titleId="search-title">Panel content</MutualFundPanel>);
    expect(screen.getByRole('heading', { name: 'Search schemes' })).toBeInTheDocument();
    expect(screen.getByText('Find a fund.')).toBeInTheDocument();
    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('renders a scheme and reports when it is selected', () => {
    const onSelect = vi.fn();
    const scheme = { schemeCode: 125497, schemeName: 'HDFC Top 100 Fund' };
    render(<MutualFundSchemeOption scheme={scheme} onSelect={onSelect} selected />);
    fireEvent.click(screen.getByRole('button', { name: /HDFC Top 100 Fund/ }));
    expect(onSelect).toHaveBeenCalledWith(scheme);
    expect(screen.getByRole('button', { name: /HDFC Top 100 Fund/ })).toHaveClass('mf-scheme-result--active');
  });
});

describe('IPO form components', () => {
  it('sends valid form events and field updates to its parent', () => {
    const onChange = vi.fn();
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => event.preventDefault());
    render(<IpoApplicationForm issue={issue} draft={{ lots: '1', bidPrice: '420', consent: false }} errors={{}} submitting={false} onChange={onChange} onSubmit={onSubmit} onCancel={vi.fn()} />);
    fireEvent.change(screen.getByLabelText('Number of lots'), { target: { value: '2' } });
    expect(onChange).toHaveBeenCalledWith({ lots: '2', bidPrice: '420', consent: false });
    fireEvent.submit(screen.getByRole('button', { name: 'Submit demo application' }).closest('form')!);
    expect(onSubmit).toHaveBeenCalled();
  });

  it('shows a confirmation and handles its return action', () => {
    const onReturn = vi.fn();
    render(<IpoApplicationConfirmation issue={issue} application={{ id: 'x', issueId: issue.id, issueSymbol: issue.symbol, lots: 2, bidPrice: 420, status: 'Submitted', createdAt: '2026-12-07T00:00:00Z', reference: 'IPO-DEMO-NST-000001' }} onReturn={onReturn} />);
    expect(screen.getByRole('heading', { name: 'Application submitted' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Return to IPO Center' }));
    expect(onReturn).toHaveBeenCalledOnce();
  });
});
import type { FormEvent, ReactNode } from 'react';
