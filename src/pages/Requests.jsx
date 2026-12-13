import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Inbox, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import RequestCard from '../components/RequestCard';

export default function Requests() {
  const {
    currentUser,
    incomingRequests,
    outgoingRequests,
    getUserById,
    updateRequestStatus,
    demoLogin,
  } = useApp();

  const [activeTab, setActiveTab] = useState('incoming');

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="card-surface p-8">
          <h1 className="font-display text-2xl font-bold text-charcoal">
            Sign in to manage your swap requests
          </h1>
          <p className="mt-2 text-sm text-muted">
            View incoming proposals from peers and track your outgoing requests.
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

  const pendingIncoming = incomingRequests.filter((r) => r.status === 'pending').length;
  const activeList = activeTab === 'incoming' ? incomingRequests : outgoingRequests;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-pine">
            Swap Inbox
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-charcoal">
            My Requests
          </h1>
          <p className="mt-1 text-sm text-muted">
            Accept or decline incoming proposals, and track swaps you&apos;ve initiated.
          </p>
        </div>

        <Link to="/explore" className="btn-secondary shrink-0">
          Find More Skills
        </Link>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2 border-b border-[#E3E8E1] pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('incoming')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'incoming'
              ? 'bg-forest text-white'
              : 'bg-white text-muted hover:text-charcoal border border-[#DCE2DC]'
          }`}
        >
          <Inbox className="h-4 w-4" />
          <span>Incoming Requests ({incomingRequests.length})</span>
          {pendingIncoming > 0 && (
            <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold text-forest">
              {pendingIncoming} new
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('sent')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'sent'
              ? 'bg-forest text-white'
              : 'bg-white text-muted hover:text-charcoal border border-[#DCE2DC]'
          }`}
        >
          <Send className="h-4 w-4" />
          <span>Sent Requests ({outgoingRequests.length})</span>
        </button>
      </div>

      {/* Request List */}
      <div className="mt-6 space-y-4">
        {activeList.length === 0 ? (
          <div className="card-surface p-10 text-center">
            <h2 className="font-display text-lg font-bold text-charcoal">
              {activeTab === 'incoming'
                ? 'No incoming requests yet'
                : 'No sent requests yet'}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {activeTab === 'incoming'
                ? 'Offer a skill so other members can propose an exchange with you.'
                : 'Browse Explore Skills and propose a swap with someone who teaches what you want to learn.'}
            </p>
            <Link
              to={activeTab === 'incoming' ? '/create-skill' : '/explore'}
              className="btn-primary mt-4"
            >
              {activeTab === 'incoming' ? 'Offer a Skill' : 'Explore Skills'}
            </Link>
          </div>
        ) : (
          activeList.map((request) => {
            const otherUser =
              activeTab === 'incoming'
                ? getUserById(request.fromUserId)
                : getUserById(request.toUserId);

            return (
              <RequestCard
                key={request.id}
                request={request}
                otherUser={otherUser}
                direction={activeTab === 'incoming' ? 'incoming' : 'outgoing'}
                onAccept={(id) => updateRequestStatus(id, 'accepted')}
                onReject={(id) => updateRequestStatus(id, 'rejected')}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
