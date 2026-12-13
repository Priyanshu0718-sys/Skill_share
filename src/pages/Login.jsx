import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeftRight, Info, LogIn } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { demoLogin } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('maya@skillswap.demo');
  const [password, setPassword] = useState('demo1234');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    demoLogin({ email });
    navigate('/dashboard');
  };

  const handleQuickDemo = () => {
    demoLogin({ email: 'maya@skillswap.demo' });
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-14 sm:px-6">
      <div className="card-surface p-7 sm:p-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-lime">
            <ArrowLeftRight className="h-4 w-4" />
          </div>
          <span className="font-display text-xl font-bold text-forest">SkillSwap</span>
        </div>

        <h1 className="mt-5 font-display text-2xl font-bold text-charcoal">
          Demo Sign In
        </h1>
        <p className="mt-1 text-sm text-muted">
          Sign in to access your personalised skill dashboard and swap requests.
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#DCE6DB] bg-[#F2F6F0] p-3 text-xs text-forest">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Frontend Demo Mode:</strong> Authentication is simulated locally with
            LocalStorage. No real credentials are sent to a server.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-charcoal">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              placeholder="you@example.com"
              className="input-field mt-1.5"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-charcoal"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
              }}
              placeholder="Enter demo password"
              className="input-field mt-1.5"
            />
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.password}</p>
            )}
          </div>

          <button type="submit" className="btn-primary w-full py-2.5">
            <LogIn className="h-4 w-4" />
            Demo Login
          </button>
        </form>

        <button
          type="button"
          onClick={handleQuickDemo}
          className="btn-secondary mt-3 w-full py-2.5 text-xs"
        >
          Instant Demo Sign-In as Maya Lin
        </button>

        <p className="mt-6 text-center text-sm text-muted">
          New to SkillSwap?{' '}
          <Link to="/register" className="font-semibold text-forest hover:underline">
            Create a demo account
          </Link>
        </p>
      </div>
    </div>
  );
}
