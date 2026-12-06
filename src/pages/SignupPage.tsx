import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { signup } from '@/services/authService';
import { ROUTES } from '@/shared/constants/routes';

/** Renders account signup with simple, beginner-friendly field validation. */
export default function SignupPage() {
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  const { signIn } = useAuth(); const navigate = useNavigate();
  /** Validates signup inputs and creates a temporary demo session. */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2) { setError('Please enter your full name.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address.'); return; }
    if (password.length < 6) { setError('Choose a password with at least 6 characters.'); return; }
    signIn(signup(name, email)); navigate(ROUTES.DASHBOARD);
  }
  return <main className="auth-page"><section className="auth-card"><div className="brand-mark">B</div><span className="eyebrow">PERSONAL BANKING</span><h1>Create your account</h1><p>Set up a demo profile to explore the dashboard.</p><form onSubmit={handleSubmit}><label htmlFor="signup-name">Full name</label><input id="signup-name" className="form-control" value={name} onChange={(event) => setName(event.target.value)} required /><label htmlFor="signup-email">Email address</label><input id="signup-email" className="form-control" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /><label htmlFor="signup-password">Password</label><input id="signup-password" className="form-control" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />{error && <p className="form-error" role="alert">{error}</p>}<button className="btn btn-primary w-100 mt-3">Create account</button></form><p className="auth-foot">Already registered? <Link to={ROUTES.LOGIN}>Sign in</Link></p></section></main>;
}
