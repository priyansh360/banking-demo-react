import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { login } from '@/services/authService';
import { ROUTES } from '@/shared/constants/routes';

/** Renders the demo sign-in screen with a single static credential check. */
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();
  /** Checks credentials and enters the dashboard when they match. */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const user = login(email, password);
    if (!user) { setError('Email or password is incorrect. Use the demo credentials shown below.'); return; }
    signIn(user);
    navigate(ROUTES.DASHBOARD);
  }
  return <main className="auth-page"><section className="auth-card"><div className="brand-mark">B</div><span className="eyebrow">PERSONAL BANKING</span><h1>Welcome back</h1><p>Sign in to continue to your banking dashboard.</p>
    <form onSubmit={handleSubmit}><label htmlFor="login-email">Email address</label><input id="login-email" className="form-control" type="text" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" /><label htmlFor="login-password">Password</label><input id="login-password" className="form-control" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />{error && <p className="form-error" role="alert">{error}</p>}<button className="btn btn-primary w-100 mt-3">Sign in</button></form>
    <div className="demo-credentials"><strong>Demo access</strong><span>priyansh.mishra19@gmail.com</span><span>Password: 123456</span></div><p className="auth-foot">New here? <Link to={ROUTES.SIGNUP}>Create an account</Link></p>
  </section></main>;
}
