import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Info, Lock, Mail, User } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { homeFor, isUolEmail } from '../utils/auth.js';
import { societyNames } from '../data/societies.js';

export default function Login() {
  const [params, setParams] = useSearchParams();
  const mode = params.get('mode') === 'signup' ? 'signup' : 'login';
  const { user, login, signup, toast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [role, setRole] = useState('student');
  const [society, setSociety] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});

  if (user) return <Navigate to={from || homeFor(user.role)} replace />;

  const validateEmail = (value) => {
    if (!value.trim()) return 'Enter your university email.';
    if (!isUolEmail(value)) return 'Only university emails ending with uol.edu.pk can sign in.';
    return '';
  };

  const clear = (key) => setErrors((prev) => ({ ...prev, [key]: undefined, form: undefined }));

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (mode === 'signup' && fullName.trim().length < 2) found.fullName = 'Enter your full name.';
    const emailErr = validateEmail(email);
    if (emailErr) found.email = emailErr;
    if (mode === 'signup' && password.length < 8) found.password = 'Password must be at least 8 characters.';
    if (mode === 'login' && !password) found.password = 'Enter your password.';
    if (mode === 'signup' && confirm !== password) found.confirm = 'Passwords do not match.';
    if (mode === 'signup' && role === 'organizer' && !society) found.society = 'Choose the society you organize.';
    setErrors(found);
    if (Object.keys(found).length) {
      window.setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 0);
      return;
    }

    setBusy(true);
    const res =
      mode === 'signup'
        ? await signup({ name: fullName.trim(), email, password, role, society })
        : await login({ email, password });
    setBusy(false);

    if (!res.ok) {
      setErrors({ form: res.error });
      return;
    }
    toast(mode === 'signup' ? `Account created. Welcome, ${res.user.name}!` : `Welcome back, ${res.user.name}!`);
    navigate(from || homeFor(res.user.role), { replace: true });
  };

  const switchMode = (next) => {
    setErrors({});
    setParams(next === 'signup' ? { mode: 'signup' } : {}, { replace: true, state: location.state });
  };

  const aria = (key) => ({
    'aria-invalid': errors[key] ? 'true' : 'false',
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  });

  return (
    <section className="auth">
      <div className="auth__side">
        <span className="auth__eyebrow">UNIVERSITY OF LAHORE</span>
        <h1>
          Your campus.
          <br />
          <span>Your community.</span>
        </h1>
        <p>Sign in with your university email to discover societies, register for events and keep your tickets in one place.</p>
        <ul>
          <li>Students: register for events and get digital tickets</li>
          <li>Organizers: publish and manage your society&apos;s events</li>
          <li>Track certificates and participation</li>
        </ul>
      </div>

      <div className="auth__panel">
        <form className="auth__card" onSubmit={submit} noValidate>
          <div className="auth__tabs" role="tablist">
            <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'is-active' : ''} onClick={() => switchMode('login')}>
              Log in
            </button>
            <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'is-active' : ''} onClick={() => switchMode('signup')}>
              Create account
            </button>
          </div>

          <h2>{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h2>
          <p className="auth__sub">Use your university email ending with <strong>uol.edu.pk</strong>.</p>

          {location.state?.from && (
            <div className="auth__notice">
              <Info size={16} /> Please log in to continue.
            </div>
          )}
          {errors.form && (
            <div className="auth__error" role="alert">
              <AlertCircle size={16} /> {errors.form}
            </div>
          )}

          {mode === 'signup' && (
            <div className="field">
              <label>I am a</label>
              <div className="role-switch role-switch--block" role="group" aria-label="Account type">
                <button type="button" className={role === 'student' ? 'is-active' : ''} onClick={() => setRole('student')}>
                  Student
                </button>
                <button type="button" className={role === 'organizer' ? 'is-active' : ''} onClick={() => setRole('organizer')}>
                  Society organizer
                </button>
              </div>
            </div>
          )}

          {mode === 'signup' && role === 'organizer' && (
            <div className={`field ${errors.society ? 'has-error' : ''}`}>
              <label htmlFor="society">Your society</label>
              <select
                id="society"
                {...aria('society')}
                value={society}
                onChange={(e) => {
                  setSociety(e.target.value);
                  clear('society');
                }}
              >
                <option value="">Choose your society</option>
                {societyNames.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.society ? (
                <p className="field__error" id="society-error" role="alert">{errors.society}</p>
              ) : (
                <p className="field__hint">Chosen once. You will only manage this society&apos;s events.</p>
              )}
            </div>
          )}

          {mode === 'signup' && (
            <div className={`field ${errors.fullName ? 'has-error' : ''}`}>
              <label htmlFor="fullName">Full name</label>
              <div className="input-icon">
                <User size={18} />
                <input
                  id="fullName"
                  {...aria('fullName')}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clear('fullName');
                  }}
                  placeholder="e.g. Ayesha Khan"
                  autoComplete="name"
                />
              </div>
              {errors.fullName && <p className="field__error" id="fullName-error" role="alert">{errors.fullName}</p>}
            </div>
          )}

          <div className={`field ${errors.email ? 'has-error' : ''}`}>
            <label htmlFor="email">University email</label>
            <div className="input-icon">
              <Mail size={18} />
              <input
                id="email"
                {...aria('email')}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clear('email');
                }}
                onBlur={() => email && setErrors((prev) => ({ ...prev, email: validateEmail(email) || undefined }))}
                placeholder="yourname@uol.edu.pk"
                autoComplete="email"
              />
            </div>
            {errors.email && <p className="field__error" id="email-error" role="alert">{errors.email}</p>}
          </div>

          <div className={`field ${errors.password ? 'has-error' : ''}`}>
            <label htmlFor="password">Password</label>
            <div className="input-icon">
              <Lock size={18} />
              <input
                id="password"
                {...aria('password')}
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clear('password');
                }}
                placeholder={mode === 'signup' ? 'At least 8 characters' : 'Your password'}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              />
              <button type="button" className="icon-btn" onClick={() => setShowPw((s) => !s)} aria-label={showPw ? 'Hide password' : 'Show password'}>
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="field__error" id="password-error" role="alert">{errors.password}</p>}
          </div>

          {mode === 'signup' && (
            <div className={`field ${errors.confirm ? 'has-error' : ''}`}>
              <label htmlFor="confirm">Confirm password</label>
              <div className="input-icon">
                <Lock size={18} />
                <input
                  id="confirm"
                  {...aria('confirm')}
                  type={showPw ? 'text' : 'password'}
                  value={confirm}
                  onChange={(e) => {
                    setConfirm(e.target.value);
                    clear('confirm');
                  }}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                />
              </div>
              {errors.confirm && <p className="field__error" id="confirm-error" role="alert">{errors.confirm}</p>}
            </div>
          )}

          <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={busy}>
            {busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Log in'}
          </button>

          {mode === 'login' && (
            <p className="auth__demo">
              Demo accounts (password <strong>password123</strong>): <strong>student@uol.edu.pk</strong> and{' '}
              <strong>organizer@uol.edu.pk</strong> (Robotech Society).
            </p>
          )}
          <p className="auth__demo">
            Demo mode: accounts live only in this browser (no server yet). Your password is stored as a hash, not as text.
          </p>

          <p className="auth__switch">
            {mode === 'signup' ? 'Already have an account?' : 'New to SocietySync?'}{' '}
            <button type="button" className="link-btn" onClick={() => switchMode(mode === 'signup' ? 'login' : 'signup')}>
              {mode === 'signup' ? 'Log in' : 'Create an account'}
            </button>
          </p>
          <Link to="/" className="auth__back">← Back to home</Link>
        </form>
      </div>
    </section>
  );
}
