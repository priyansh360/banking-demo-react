import type { ComponentType, ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { DashboardProvider } from '@/context/DashboardContext';
import AccountsPage from '@/pages/AccountsPage';
import AccountDetailsPage from '@/pages/AccountDetailsPage';
import AddPayeePage from '@/pages/AddPayeePage';
import DashboardPage from '@/pages/DashboardPage';
import DematPage from '@/pages/DematPage';
import DepositsPage from '@/pages/DepositsPage';
import IpoApplicationPage from '@/pages/IpoApplicationPage';
import IpoPage from '@/pages/IpoPage';
import LoginPage from '@/pages/LoginPage';
import MutualFundsExplorerPage from '@/pages/MutualFundsExplorerPage';
import MutualFundsPage from '@/pages/MutualFundsPage';
import NotFoundPage from '@/pages/NotFoundPage';
import OpenDepositPage from '@/pages/OpenDepositPage';
import RecentTransactionsPage from '@/pages/RecentTransactionsPage';
import SendMoneyPage from '@/pages/SendMoneyPage';
import SignupPage from '@/pages/SignupPage';
import ViewPayeesPage from '@/pages/ViewPayeesPage';
import { searchSchemes, fetchSchemes, fetchLatestNav, fetchNavHistory } from '@/services/mutualFundService';

vi.mock('@/services/mutualFundService', () => ({
  searchSchemes: vi.fn(), fetchSchemes: vi.fn(), fetchLatestNav: vi.fn(), fetchNavHistory: vi.fn(),
}));

const schemes = [{ schemeCode: 125497, schemeName: 'HDFC Top 100 Fund - Direct Plan - Growth' }];

beforeEach(() => {
  vi.mocked(searchSchemes).mockResolvedValue(schemes);
  vi.mocked(fetchSchemes).mockResolvedValue(schemes);
  vi.mocked(fetchLatestNav).mockResolvedValue({
    meta: { fund_house: 'HDFC Mutual Fund', scheme_type: 'Open Ended', scheme_category: 'Equity', scheme_code: 125497, scheme_name: schemes[0]!.schemeName, isin_growth: null, isin_div_reinvestment: null },
    data: [{ date: '26-10-2024', nav: '892.45600' }], status: 'SUCCESS',
  });
  vi.mocked(fetchNavHistory).mockResolvedValue({
    meta: { fund_house: 'HDFC Mutual Fund', scheme_type: 'Open Ended', scheme_category: 'Equity', scheme_code: 125497, scheme_name: schemes[0]!.schemeName, isin_growth: null, isin_div_reinvestment: null },
    data: [], status: 'SUCCESS',
  });
});

// Wraps each page in the router and shared providers it expects in the application.
function renderPage(page: ReactNode, path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><AuthProvider><DashboardProvider>{page}</DashboardProvider></AuthProvider></MemoryRouter>);
}

// Mounts an IPO child route so the page receives its route parameter.
function renderIpoApplication() {
  return render(
    <MemoryRouter initialEntries={['/dashboard/ipo/apply/northstar']}>
      <AuthProvider><DashboardProvider><Routes><Route path="/dashboard/ipo/apply/:issueId" element={<IpoApplicationPage />} /></Routes></DashboardProvider></AuthProvider>
    </MemoryRouter>,
  );
}

describe('page rendering', () => {
  const pages: Array<[string, ComponentType, string | RegExp]> = [
    ['accounts', AccountsPage, 'Accounts'],
    ['account details', AccountDetailsPage, 'Account Details'],
    ['add payee', AddPayeePage, 'Add Payee'],
    ['dashboard', DashboardPage, 'Accounts'],
    ['demat', DematPage, /Your investments/],
    ['deposits', DepositsPage, 'Deposits'],
    ['IPO center', IpoPage, 'IPO Center'],
    ['login', LoginPage, 'Welcome back'],
    ['mutual funds landing', MutualFundsPage, /Get started with.*Mutual Funds/],
    ['mutual funds explorer', MutualFundsExplorerPage, 'Explore Mutual Funds'],
    ['not found', NotFoundPage, 'We couldn’t find that page'],
    ['open deposit', OpenDepositPage, 'Open Deposit'],
    ['recent transactions', RecentTransactionsPage, 'Recent Transactions'],
    ['send money', SendMoneyPage, 'Send Money'],
    ['signup', SignupPage, 'Create your account'],
    ['view payees', ViewPayeesPage, 'My Payees'],
  ];

  it.each(pages)('renders the %s page', (_name, Page, expectedText) => {
    renderPage(<Page />);
    expect(screen.getByRole('heading', { name: expectedText })).toBeInTheDocument();
  });

  it('renders the IPO application page for an open issue route', () => {
    renderIpoApplication();
    expect(screen.getByRole('heading', { name: 'Apply for Northstar Technologies' })).toBeInTheDocument();
  });
});

describe('page interactions', () => {
  it('shows a friendly sign-in error and saves the demo user on success', () => {
    renderPage(<LoginPage />);
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'wrong@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Email or password is incorrect.');
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'PRIYANSH.MISHRA19@GMAIL.COM' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(localStorage.getItem('banking-demo-user')).toContain('Priyansh Mishra');
  });

  it('validates signup details before saving a temporary user', () => {
    renderPage(<SignupPage />);
    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'A' } });
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'nia@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter your full name.');
    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Nia Shah' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
    expect(localStorage.getItem('banking-demo-user')).toContain('Nia Shah');
  });

  it('filters deposit tabs and updates the selected product content', () => {
    renderPage(<DepositsPage />);
    fireEvent.click(screen.getByRole('tab', { name: 'Recurring Deposits' }));
    expect(screen.getByRole('heading', { name: 'Explore Recurring Deposits' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Recurring Deposits' })).toHaveAttribute('aria-selected', 'true');
  });

  it('shows the invalid IPO route state for an unknown issue', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard/ipo/apply/nope']}>
        <AuthProvider><DashboardProvider><Routes><Route path="/dashboard/ipo/apply/:issueId" element={<IpoApplicationPage />} /></Routes></DashboardProvider></AuthProvider>
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Issue unavailable' })).toBeInTheDocument();
  });

  it('validates and saves a new payee from the form', async () => {
    renderPage(<AddPayeePage />);
    fireEvent.change(screen.getByLabelText('Payee full name'), { target: { value: 'M' } });
    fireEvent.change(screen.getByLabelText('Account number'), { target: { value: '12345678' } });
    fireEvent.change(screen.getByLabelText('Bank name'), { target: { value: 'Demo Bank' } });
    fireEvent.change(screen.getByLabelText('IFSC code'), { target: { value: 'DEMO0001234' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add Payee' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Enter the payee’s full name.');
    fireEvent.change(screen.getByLabelText('Payee full name'), { target: { value: 'Maya Rao' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add Payee' }));
    await waitFor(() => expect(JSON.parse(localStorage.getItem('banking-demo-payees') ?? '[]')).toHaveLength(3));
  });

  it('shows the selected payee and links to recipient routes', async () => {
    renderPage(<SendMoneyPage />);
    await screen.findByRole('option', { name: /Aarav Sharma/ });
    fireEvent.change(screen.getByLabelText('To'), { target: { value: 'payee-1' } });
    expect(screen.getByText('Aarav Sharma')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add Payee' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View Payees' })).toBeInTheDocument();
  });

  it('shows the mutual fund search results and latest NAV when a scheme is selected', async () => {
    renderPage(<MutualFundsExplorerPage />);
    const schemeButton = await screen.findByRole('button', { name: /HDFC Top 100 Fund/ });
    fireEvent.click(schemeButton);
    expect(await screen.findByText('₹892.456')).toBeInTheDocument();
    expect(screen.getByText('HDFC Mutual Fund')).toBeInTheDocument();
  });

  it('filters IPOs and opens details for an available listing', async () => {
    renderPage(<IpoPage />);
    fireEvent.click(screen.getByRole('button', { name: /^Open$/ }));
    expect(screen.getByRole('heading', { name: 'Northstar Technologies', level: 3 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Greenfield Renewables' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Harbor Life Sciences' })).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /View details/ })[0]!);
    expect(screen.getByRole('heading', { name: 'Northstar Technologies', level: 2 })).toBeInTheDocument();
  });

  it('submits a valid demo deposit and shows confirmation', () => {
    renderPage(<OpenDepositPage />);
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '5000' } });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByRole('status')).toHaveTextContent('Fixed deposit request created for ₹5,000.');
  });
});
