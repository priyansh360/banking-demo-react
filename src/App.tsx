import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { DashboardProvider } from '@/context/DashboardContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import DashboardPage from '@/pages/DashboardPage';
import OpenDepositPage from '@/pages/OpenDepositPage';
import AddPayeePage from '@/pages/AddPayeePage';
import ViewPayeesPage from '@/pages/ViewPayeesPage';
import AccountDetailsPage from '@/pages/AccountDetailsPage';
import RecentTransactionsPage from '@/pages/RecentTransactionsPage';
import MutualFundsExplorerPage from '@/pages/MutualFundsExplorerPage';
import IpoApplicationPage from '@/pages/IpoApplicationPage';
import NotFoundPage from '@/pages/NotFoundPage';
import { ROUTES } from '@/shared/constants/routes';

/** Declares app routes and provides authentication and dashboard state. */
export default function App() {
  return <AuthProvider><DashboardProvider><Routes>
    <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.DASHBOARD} replace />} />
    <Route path={ROUTES.LOGIN} element={<LoginPage />} /><Route path={ROUTES.SIGNUP} element={<SignupPage />} />
    <Route path={ROUTES.DASHBOARD} element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
    <Route path={ROUTES.OPEN_DEPOSIT} element={<ProtectedRoute><OpenDepositPage /></ProtectedRoute>} />
    <Route path={ROUTES.ADD_PAYEE} element={<ProtectedRoute><AddPayeePage /></ProtectedRoute>} />
    <Route path={ROUTES.VIEW_PAYEES} element={<ProtectedRoute><ViewPayeesPage /></ProtectedRoute>} />
    <Route path={ROUTES.ACCOUNT_DETAILS} element={<ProtectedRoute><AccountDetailsPage /></ProtectedRoute>} />
    <Route path={ROUTES.RECENT_TRANSACTIONS} element={<ProtectedRoute><RecentTransactionsPage /></ProtectedRoute>} />
    <Route path={ROUTES.MUTUAL_FUNDS_EXPLORE} element={<ProtectedRoute><MutualFundsExplorerPage /></ProtectedRoute>} />
    <Route path="/dashboard/ipo/apply/:issueId" element={<ProtectedRoute><IpoApplicationPage /></ProtectedRoute>} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></DashboardProvider></AuthProvider>;
}
