import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, PlusCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  EXPERIENCE_LEVELS,
  LEARNING_PREFERENCES,
  SKILL_CATEGORIES,
} from '../data/mockUsers';

export default function CreateSkill() {
  const { currentUser, createSkillOffer, demoLogin } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    category: SKILL_CATEGORIES[0],
    experienceLevel: 'Intermediate',
    description: '',
    wantInReturn: '',
    preference: 'Online',
  });
  const [errors, setErrors] = useState({});

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="card-surface p-8">
          <h1 className="font-display text-2xl font-bold text-charcoal">
            Sign in to publish a skill offer
          </h1>
          <p className="mt-2 text-sm text-muted">
            Your listing will appear on Explore Skills under your demo profile.
          </p>
          <button
            type="button"
            onClick={() => demoLogin({ email: 'maya@skillswap.demo' })}
            className="btn-primary mt-5"
          >
            Continue as Demo User (Maya Lin)
          </button>
        </div>
      </div>
    );
  }

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim() || form.title.trim().length < 2) {
      next.title = 'Please enter a skill name (at least 2 characters).';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description = 'Please provide a short description (at least 15 characters).';
    }
    if (!form.wantInReturn.trim()) {
      next.wantInReturn = 'Please enter what you would like to learn in return.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    createSkillOffer(form);
    navigate('/explore');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-pine">
          Share Your Knowledge
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-charcoal">
          Create a Skill Offer
        </h1>
        <p className="mt-1 text-sm text-muted">
          Publish what you can teach and specify what you&apos;d like to learn in return.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card-surface mt-6 space-y-5 p-6 sm:p-8" noValidate>
        <div>
          <label htmlFor="skill-title" className="block text-xs font-semibold text-charcoal">
            Skill name
          </label>
          <input
            id="skill-title"
            type="text"
            value={form.title}
            onChange={(e) => updateField('title', e.target.value)}
            placeholder="e.g. Conversational Spanish, React Hooks, Acoustic Guitar"
            className="input-field mt-1.5"
          />
          {errors.title && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.title}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="skill-category"
              className="block text-xs font-semibold text-charcoal"
            >
              Category
            </label>
            <select
              id="skill-category"
              value={form.category}
              onChange={(e) => updateField('category', e.target.value)}
              className="input-field mt-1.5"
            >
              {SKILL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="skill-level"
              className="block text-xs font-semibold text-charcoal"
            >
              Experience level
            </label>
            <select
              id="skill-level"
              value={form.experienceLevel}
              onChange={(e) => updateField('experienceLevel', e.target.value)}
              className="input-field mt-1.5"
            >
              {EXPERIENCE_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="skill-desc" className="block text-xs font-semibold text-charcoal">
            Short description
          </label>
          <textarea
            id="skill-desc"
            rows={4}
            value={form.description}
            onChange={(e) => updateField('description', e.target.value)}
            placeholder="Describe what you'll cover, who it's great for, and how a typical session looks..."
            className="input-field mt-1.5 resize-none"
          />
          {errors.description && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.description}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="skill-want" className="block text-xs font-semibold text-charcoal">
              What I want to learn in return
            </label>
            <input
              id="skill-want"
              type="text"
              value={form.wantInReturn}
              onChange={(e) => updateField('wantInReturn', e.target.value)}
              placeholder="e.g. Guitar, UI/UX design, French"
              className="input-field mt-1.5"
            />
            {errors.wantInReturn && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.wantInReturn}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="skill-pref" className="block text-xs font-semibold text-charcoal">
              Learning preference
            </label>
            <select
              id="skill-pref"
              value={form.preference}
              onChange={(e) => updateField('preference', e.target.value)}
              className="input-field mt-1.5"
            >
              {LEARNING_PREFERENCES.map((pref) => (
                <option key={pref} value={pref}>
                  {pref}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF1EC] pt-5">
          <Link to="/dashboard" className="btn-secondary">
            Cancel
          </Link>
          <button type="submit" className="btn-primary">
            <PlusCircle className="h-4 w-4" />
            Publish Skill Offer
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted">
          <CheckCircle2 className="h-4 w-4 text-pine" />
          <span>
            Publishing adds this listing to Explore Skills and updates your offered skills.
          </span>
        </div>
      </form>
    </div>
  );
}
