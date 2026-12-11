// Welcome, log in and sign up (FR-01, FR-02), as in Rayyan's Figma frames
// "Welcome Page", "Log in page" and "Sign up". The fields show their name
// inside the box; screen readers still get a label for each (NFR-03).
import { useState } from 'react';
import { api } from '../api.js';
import { go, linkTo } from '../router.js';
import Logo from '../components/Logo.jsx';
import { ArrowLeftIcon } from '../components/Icons.jsx';

export function Welcome() {
  return (
    <main className="auth auth-welcome">
      <div className="welcome-top">
        <Logo big />
        <p className="tagline">Conversations that grow in your voice</p>
      </div>
      <div className="welcome-actions">
        <a className="btn btn-primary btn-big" href={linkTo('/login')}>Log in</a>
        <p className="or-line"><span>Or</span></p>
        <a className="btn btn-outline btn-big" href={linkTo('/signup')}>Sign up</a>
      </div>
    </main>
  );
}

function AuthForm({ title, subtitle, children, onSubmit, error, busy, submitLabel, footer }) {
  return (
    <main className="auth auth-form">
      <a className="icon-btn" href={linkTo('/')} aria-label="Back to the welcome page"><ArrowLeftIcon /></a>
      <h1>{title}</h1>
      <p className="auth-sub">{subtitle}</p>
      <form className="stack" onSubmit={onSubmit} noValidate>
        {children}
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary btn-big" disabled={busy}>{busy ? 'Please wait…' : submitLabel}</button>
      </form>
      <p className="auth-footer">{footer}</p>
    </main>
  );
}

export function Login({ onAuth }) {
  const [form, setForm] = useState({ usernameOrEmail: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { user } = await api('POST', '/auth/login', form);
      // FR-03: go back to the page that sent the visitor here, if there was one.
      const back = sessionStorage.getItem('vt_after_login');
      sessionStorage.removeItem('vt_after_login');
      onAuth(user);
      go(back && back !== '#/login' ? back.slice(1) : '/feed');
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <AuthForm title="Log in" subtitle="Welcome back. Time to continue the conversations." onSubmit={submit} error={error} busy={busy}
      submitLabel="Log in" footer={<>No account? <a href={linkTo('/signup')}>Sign up!</a></>}>
      <label className="field"><span className="sr-only">Username or email</span>
        <input value={form.usernameOrEmail} onChange={set('usernameOrEmail')} placeholder="Username / Email" autoComplete="username" required autoFocus />
      </label>
      <label className="field"><span className="sr-only">Password</span>
        <input type="password" value={form.password} onChange={set('password')} placeholder="Password" autoComplete="current-password" required />
      </label>
    </AuthForm>
  );
}

export function Signup({ onAuth }) {
  const [form, setForm] = useState({ displayName: '', email: '', username: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (form.password.length < 8) return setError('The password must be at least 8 characters.');
    setBusy(true);
    setError('');
    try {
      const { user } = await api('POST', '/auth/register', form);
      onAuth(user);
      go('/feed');
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <AuthForm title="Sign up" subtitle="Create your account to start talking." onSubmit={submit} error={error} busy={busy}
      submitLabel="Create account" footer={<>Have an account? <a href={linkTo('/login')}>Log in!</a></>}>
      <label className="field"><span className="sr-only">Full name</span>
        <input value={form.displayName} onChange={set('displayName')} placeholder="Full name" autoComplete="name" maxLength={50} autoFocus />
      </label>
      <label className="field"><span className="sr-only">Email</span>
        <input type="email" value={form.email} onChange={set('email')} placeholder="Email" autoComplete="email" required />
      </label>
      <label className="field"><span className="sr-only">Username</span>
        <input value={form.username} onChange={set('username')} placeholder="Username" autoComplete="username" required maxLength={30} />
      </label>
      <label className="field"><span className="sr-only">Password (at least 8 characters)</span>
        <input type="password" value={form.password} onChange={set('password')} placeholder="Password (at least 8 characters)" autoComplete="new-password" required minLength={8} />
      </label>
    </AuthForm>
  );
}
