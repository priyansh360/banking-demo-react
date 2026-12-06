import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { authReducer, type AuthUser } from '@/context/authReducer';

interface AuthContextValue { user: AuthUser | null; signIn: (user: AuthUser) => void; signOut: () => void; }
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/** Provides the signed-in demo user to the application. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, null, () => {
    const storedUser = localStorage.getItem('banking-demo-user');
    return { user: storedUser ? JSON.parse(storedUser) as AuthUser : null };
  });
  const value = useMemo<AuthContextValue>(() => ({
    user: state.user,
    signIn: (user) => { localStorage.setItem('banking-demo-user', JSON.stringify(user)); dispatch({ type: 'SIGN_IN', user }); },
    signOut: () => { localStorage.removeItem('banking-demo-user'); dispatch({ type: 'SIGN_OUT' }); },
  }), [state.user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Reads the authentication context. */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
