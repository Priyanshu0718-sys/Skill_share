import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';

export default function SwapModal() {
  const {
    swapModalTarget,
    closeSwapModal,
    currentUser,
    sendSwapRequest,
  } = useApp();

  const targetUser = swapModalTarget?.user || null;
  const theyTeachOptions = targetUser?.skillsOffered?.length
    ? targetUser.skillsOffered
    : [swapModalTarget?.requestedSkill || 'Skill'];
  const myOfferOptions = currentUser?.skillsOffered?.length
    ? currentUser.skillsOffered
    : ['General Mentorship'];

  const [requestedSkill, setRequestedSkill] = useState('');
  const [offeredSkill, setOfferedSkill] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!swapModalTarget || !targetUser) return;
    const initialRequested = swapModalTarget.requestedSkill || theyTeachOptions[0] || '';
    const initialOffered = swapModalTarget.offeredSkill || myOfferOptions[0] || '';
    setRequestedSkill(initialRequested);
    setOfferedSkill(initialOffered);
    setMessage(
      `Hi ${targetUser.name.split(' ')[0]}, I'd love to learn ${initialRequested} from you! In exchange, I can teach you ${initialOffered}.`
    );
    setError('');
  }, [swapModalTarget]);

  if (!swapModalTarget || !targetUser || !currentUser) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!requestedSkill.trim() || !offeredSkill.trim()) {
      setError('Please select both the skill you want to learn and the skill you offer.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write a short introductory message (at least 10 characters).');
      return;
    }

    sendSwapRequest({
      toUserId: targetUser.id,
      requestedSkill,
      offeredSkill,
      message,
    });
    closeSwapModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="swap-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#DCE2DC] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar user={targetUser} size="md" />
            <div>
              <h2 id="swap-modal-title" className="font-display text-lg font-bold text-charcoal">
                Propose a Skill Swap
              </h2>
              <p className="text-xs text-muted">
                with <span className="font-semibold text-forest">{targetUser.name}</span> •{' '}
                {targetUser.location}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeSwapModal}
            className="rounded-lg p-1.5 text-muted transition-colors hover:bg-canvas hover:text-charcoal"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-3 rounded-xl bg-canvas p-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-muted">
                Skill they can teach you
              </label>
              <select
                value={requestedSkill}
                onChange={(e) => setRequestedSkill(e.target.value)}
                className="input-field mt-1.5"
              >
                {Array.from(new Set([...theyTeachOptions, requestedSkill].filter(Boolean))).map(
                  (skill) => (
                    <option key={skill} value={skill}>
                      {skill}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted">
                Skill you can offer
              </label>
              <select
                value={offeredSkill}
                onChange={(e) => setOfferedSkill(e.target.value)}
                className="input-field mt-1.5"
              >
                {Array.from(new Set([...myOfferOptions, offeredSkill].filter(Boolean))).map(
                  (skill) => (
                    <option key={skill} value={skill}>
                      {skill}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 rounded-lg bg-[#EDF3EE] px-3 py-2 text-xs font-medium text-forest">
            <ArrowLeftRight className="h-3.5 w-3.5" />
            <span>
              You teach <strong>{offeredSkill}</strong> ↔ They teach{' '}
              <strong>{requestedSkill}</strong>
            </span>
          </div>

          <div>
            <label htmlFor="swap-message" className="block text-xs font-semibold text-charcoal">
              Introductory message
            </label>
            <textarea
              id="swap-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError('');
              }}
              placeholder="Share your goals, availability, and how you'd like to swap..."
              className="input-field mt-1.5 resize-none"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button type="button" onClick={closeSwapModal} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              <Send className="h-4 w-4" />
              Send Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
