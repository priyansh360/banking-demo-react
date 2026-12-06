import type { AuthUser } from '@/context/authReducer';

const DEMO_EMAIL = 'priyansh.mishra19@gmail.com';
const DEMO_PASSWORD = '123456';

/** Checks the one static demo email and password pair. */
export function login(email: string, password: string): AuthUser | null {
  if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
    return { name: 'Priyansh Mishra', email: DEMO_EMAIL };
  }
  return null;
}

/** Creates a temporary user from the validated signup form. */
export function signup(name: string, email: string): AuthUser {
  return { name: name.trim(), email: email.trim().toLowerCase() };
}
