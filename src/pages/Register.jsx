import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeftRight, Info, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Register() {
  const { demoRegister } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    teachSkill: '',
    wantSkill: '',
  });
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    demoRegister({
      name: form.name,
      email: form.email,
      teachSkill: form.teachSkill,
      wantSkill: form.wantSkill,
    });
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto flex max-w-lg flex-col justify-center px-4 py-12 sm:px-6">
      <div className="card-surface p-7 sm:p-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-lime">
            <ArrowLeftRight className="h-4 w-4" />
          </div>
          <span className="font-display text-xl font-bold text-forest">SkillSwap</span>
        </div>

        <h1 className="mt-5 font-display text-2xl font-bold text-charcoal">
          Create your demo account
        </h1>
        <p className="mt-1 text-sm text-muted">
          Set up your peer learning profile and start proposing skill swaps.
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#DCE6DB] bg-[#F2F6F0] p-3 text-xs text-forest">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Demo Registration:</strong> Your profile is stored locally in your
            browser so you can test matching and swap proposals immediately.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label htmlFor="reg-name" className="block text-xs font-semibold text-charcoal">
              Full name
            </label>
            <input
              id="reg-name"
              type="text"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="e.g. Alex Rivera"
              className="input-field mt-1.5"
            />
            {errors.name && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-xs font-semibold text-charcoal">
              Email address
            </label>
            <input
              id="reg-email"
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="alex@example.com"
              className="input-field mt-1.5"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-password"
                className="block text-xs font-semibold text-charcoal"
              >
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                placeholder="Min. 6 characters"
                className="input-field mt-1.5"
              />
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.password}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-confirm"
                className="block text-xs font-semibold text-charcoal"
              >
                Confirm password
              </label>
              <input
                id="reg-confirm"
                type="password"
                value={form.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                placeholder="Repeat password"
                className="input-field mt-1.5"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 rounded-xl bg-canvas p-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-teach"
                className="block text-xs font-semibold text-charcoal"
              >
                Skill you can teach (optional)
              </label>
              <input
                id="reg-teach"
                type="text"
                value={form.teachSkill}
                onChange={(e) => updateField('teachSkill', e.target.value)}
                placeholder="e.g. Python programming"
                className="input-field mt-1.5"
              />
            </div>

            <div>
              <label htmlFor="reg-want" className="block text-xs font-semibold text-charcoal">
                Skill you want to learn (optional)
              </label>
              <input
                id="reg-want"
                type="text"
                value={form.wantSkill}
                onChange={(e) => updateField('wantSkill', e.target.value)}
                placeholder="e.g. Guitar"
                className="input-field mt-1.5"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full py-2.5">
            <UserPlus className="h-4 w-4" />
            Create Demo Account &amp; Continue
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Already have a demo account?{' '}
          <Link to="/login" className="font-semibold text-forest hover:underline">
            Demo Login
          </Link>
        </p>
      </div>
    </div>
  );
}
