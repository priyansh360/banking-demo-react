import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '@/App';
import { ROUTES } from '@/shared/constants/routes';

// Mounts the production app router from a chosen URL.
function renderApp(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

describe('application routes', () => {
  it('redirects signed-out dashboard visitors to login', () => {
    renderApp(ROUTES.DASHBOARD);
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
  });

  it('protects child routes such as account details', () => {
    renderApp(ROUTES.ACCOUNT_DETAILS);
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
  });

  it('renders a protected child page for a stored user', () => {
    localStorage.setItem('banking-demo-user', JSON.stringify({ name: 'Sam Lee', email: 'sam@example.com' }));
    renderApp(ROUTES.ACCOUNT_DETAILS);
    expect(screen.getByRole('heading', { name: 'Account Details' })).toBeInTheDocument();
  });

  it('switches dashboard content when the user chooses another navigation tab', () => {
    localStorage.setItem('banking-demo-user', JSON.stringify({ name: 'Sam Lee', email: 'sam@example.com' }));
    renderApp(ROUTES.DASHBOARD);
    fireEvent.click(screen.getByRole('button', { name: 'Send Money' }));
    expect(screen.getByRole('heading', { name: 'Send Money' })).toBeInTheDocument();
  });

  it('redirects the home route into the dashboard and renders the fallback for unknown routes', () => {
    localStorage.setItem('banking-demo-user', JSON.stringify({ name: 'Sam Lee', email: 'sam@example.com' }));
    const { unmount } = renderApp(ROUTES.HOME);
    expect(screen.getByRole('heading', { name: 'Accounts' })).toBeInTheDocument();
    unmount();
    renderApp('/unknown-page');
    expect(screen.getByRole('heading', { name: 'We couldn’t find that page' })).toBeInTheDocument();
  });
});
