import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Inbox,
  MapPin,
  Plus,
  PlusCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import Avatar from '../components/Avatar';
import UserCard from '../components/UserCard';

export default function Dashboard() {
  const {
    currentUser,
    mutualMatches,
    incomingRequests,
    outgoingRequests,
    getUserById,
    openSwapModal,
    updateRequestStatus,
    addPersonalSkillTag,
    demoLogin,
  } = useApp();

  const [newTeachSkill, setNewTeachSkill] = useState('');
  const [newWantSkill, setNewWantSkill] = useState('');

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="card-surface p-8">
          <h1 className="font-display text-2xl font-bold text-charcoal">
            Sign in to view your SkillSwap Dashboard
          </h1>
          <p className="mt-2 text-sm text-muted">
            Use the demo account to see mutual matches, manage incoming swap requests, and
            publish skill offers.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => demoLogin({ email: 'maya@skillswap.demo' })}
              className="btn-primary"
            >
              Continue as Demo User (Maya Lin)
            </button>
            <Link to="/login" className="btn-secondary">
              Go to Demo Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleAddTeach = (e) => {
    e.preventDefault();
    if (!newTeachSkill.trim()) return;
    addPersonalSkillTag('teach', newTeachSkill);
    setNewTeachSkill('');
  };

  const handleAddWant = (e) => {
    e.preventDefault();
    if (!newWantSkill.trim()) return;
    addPersonalSkillTag('want', newWantSkill);
    setNewWantSkill('');
  };

  const handlePropose = (user, requestedSkill, offeredSkill) => {
    openSwapModal({ user, requestedSkill, offeredSkill });
  };

  const pendingIncoming = incomingRequests.filter((r) => r.status === 'pending');

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="card-surface flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <Avatar user={currentUser} size="lg" />
          <div>
            <span className="inline-flex items-center rounded-full bg-[#EDF3EE] px-2.5 py-0.5 text-xs font-semibold text-forest">
              Personal Dashboard
            </span>
            <h1 className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">
              Welcome back, {currentUser.name.split(' ')[0]}
            </h1>
            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-muted">
              <span>{currentUser.role}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {currentUser.location}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/create-skill" className="btn-primary">
            <PlusCircle className="h-4 w-4" />
            Add Skill Offer
          </Link>
          <Link to="/explore" className="btn-secondary">
            Explore All Skills
          </Link>
        </div>
      </div>

      {/* Skills I Can Teach & Want to Learn */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-charcoal">
              Skills I Can Teach
            </h2>
            <span className="text-xs font-semibold text-forest">
              {currentUser.skillsOffered.length} listed
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {currentUser.skillsOffered.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                {skill}
              </span>
            ))}
          </div>

          <form onSubmit={handleAddTeach} className="mt-4 flex gap-2">
            <input
              type="text"
              value={newTeachSkill}
              onChange={(e) => setNewTeachSkill(e.target.value)}
              placeholder="Add another skill you can teach..."
              className="input-field !py-2 text-xs"
            />
            <button type="submit" className="btn-secondary !px-3.5 !py-2 text-xs shrink-0">
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>
        </section>

        <section className="card-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-charcoal">
              Skills I Want to Learn
            </h2>
            <span className="text-xs font-semibold text-pine">
              {currentUser.skillsWanted.length} targets
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {currentUser.skillsWanted.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-full border border-forest/20 bg-lime/40 px-3.5 py-1.5 text-xs font-semibold text-forest"
              >
                {skill}
              </span>
            ))}
          </div>

          <form onSubmit={handleAddWant} className="mt-4 flex gap-2">
            <input
              type="text"
              value={newWantSkill}
              onChange={(e) => setNewWantSkill(e.target.value)}
              placeholder="Add a skill you want to learn..."
              className="input-field !py-2 text-xs"
            />
            <button type="submit" className="btn-secondary !px-3.5 !py-2 text-xs shrink-0">
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>
        </section>
      </div>

      {/* Recommended Mutual Matches */}
      <section className="mt-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-pine">
              <Sparkles className="h-3.5 w-3.5" />
              Reciprocal Matching
            </span>
            <h2 className="mt-0.5 font-display text-xl font-bold text-charcoal">
              Recommended Mutual Matches ({mutualMatches.length})
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline"
          >
            Browse everyone
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {mutualMatches.length > 0 ? (
          <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {mutualMatches.map((match) => (
              <UserCard
                key={match.user.id}
                match={match}
                onProposeSwap={handlePropose}
              />
            ))}
          </div>
        ) : (
          <div className="card-surface mt-4 p-6 text-center">
            <p className="text-sm text-muted">
              No exact two-way matches yet. Add more skills you teach or want to learn
              above, or explore all community listings.
            </p>
            <Link to="/explore" className="btn-primary mt-4">
              Explore Skills
            </Link>
          </div>
        )}
      </section>

      {/* Incoming & Outgoing Swap Requests */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Incoming Requests */}
        <section className="card-surface p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Inbox className="h-5 w-5 text-forest" />
              <h2 className="font-display text-lg font-bold text-charcoal">
                Incoming Swap Requests
              </h2>
            </div>
            <Link to="/requests" className="text-xs font-semibold text-forest hover:underline">
              Manage all ({incomingRequests.length})
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {incomingRequests.length === 0 ? (
              <p className="rounded-xl bg-canvas p-4 text-sm text-muted">
                No incoming requests yet.
              </p>
            ) : (
              incomingRequests.slice(0, 3).map((req) => {
                const sender = getUserById(req.fromUserId);
                if (!sender) return null;
                return (
                  <div
                    key={req.id}
                    className="rounded-xl border border-[#E5EAE4] bg-canvas p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/profile/${sender.id}`}
                        className="flex items-center gap-2.5 hover:underline"
                      >
                        <Avatar user={sender} size="sm" />
                        <div>
                          <p className="text-sm font-semibold text-charcoal">
                            {sender.name}
                          </p>
                          <p className="text-xs text-muted">
                            Offers <strong className="text-forest">{req.offeredSkill}</strong>{' '}
                            for <strong>{req.requestedSkill}</strong>
                          </p>
                        </div>
                      </Link>

                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold capitalize text-charcoal border border-[#DCE2DC]">
                        {req.status}
                      </span>
                    </div>

                    {req.status === 'pending' && (
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateRequestStatus(req.id, 'accepted')}
                          className="btn-primary !px-3 !py-1.5 text-xs"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Accept
                        </button>
                        <button
                          type="button"
                          onClick={() => updateRequestStatus(req.id, 'rejected')}
                          className="btn-secondary !px-3 !py-1.5 text-xs"
                        >
                          <X className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {pendingIncoming.length > 0 && (
            <p className="mt-3 text-xs font-medium text-pine">
              You have {pendingIncoming.length} pending{' '}
              {pendingIncoming.length === 1 ? 'request' : 'requests'} waiting for a
              response.
            </p>
          )}
        </section>

        {/* Outgoing Requests */}
        <section className="card-surface p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Send className="h-5 w-5 text-forest" />
              <h2 className="font-display text-lg font-bold text-charcoal">
                Outgoing Swap Requests
              </h2>
            </div>
            <Link to="/requests" className="text-xs font-semibold text-forest hover:underline">
              View sent ({outgoingRequests.length})
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {outgoingRequests.length === 0 ? (
              <p className="rounded-xl bg-canvas p-4 text-sm text-muted">
                You haven&apos;t proposed any swaps yet. Visit Explore Skills to send your
                first proposal!
              </p>
            ) : (
              outgoingRequests.slice(0, 3).map((req) => {
                const recipient = getUserById(req.toUserId);
                if (!recipient) return null;
                return (
                  <div
                    key={req.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E5EAE4] bg-canvas p-4"
                  >
                    <Link
                      to={`/profile/${recipient.id}`}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <Avatar user={recipient} size="sm" />
                      <div>
                        <p className="text-sm font-semibold text-charcoal">
                          To {recipient.name}
                        </p>
                        <p className="text-xs text-muted">
                          Requested <strong className="text-forest">{req.requestedSkill}</strong>{' '}
                          • Offered {req.offeredSkill}
                        </p>
                      </div>
                    </Link>

                    <span className="rounded-full border border-[#DCE2DC] bg-white px-2.5 py-0.5 text-[11px] font-semibold capitalize text-charcoal">
                      {req.status}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
