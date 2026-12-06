export interface AuthUser { name: string; email: string; }
export interface AuthState { user: AuthUser | null; }
export type AuthAction = { type: 'SIGN_IN'; user: AuthUser } | { type: 'SIGN_OUT' };

/** Applies authentication changes to the current session. */
export function authReducer(_state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SIGN_IN': return { user: action.user };
    case 'SIGN_OUT': return { user: null };
    default: { const exhaustive: never = action; return exhaustive; }
  }
}
