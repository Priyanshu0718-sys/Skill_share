import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Check, Clock, X } from 'lucide-react';
import Avatar from './Avatar';

const STATUS_STYLES = {
  pending: {
    label: 'Pending',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  accepted: {
    label: 'Accepted',
    className: 'bg-[#E5F6DF] text-forest border-[#C2E6B8]',
  },
  rejected: {
    label: 'Declined',
    className: 'bg-stone-100 text-muted border-stone-200',
  },
};

export default function RequestCard({
  request,
  otherUser,
  direction,
  onAccept,
  onReject,
}) {
  if (!otherUser) return null;
  const status = STATUS_STYLES[request.status] || STATUS_STYLES.pending;

  // For incoming: otherUser offers request.offeredSkill and asks for request.requestedSkill
  // For outgoing: currentUser offered request.offeredSkill and requested request.requestedSkill
  const theirSkill =
    direction === 'incoming' ? request.offeredSkill : request.requestedSkill;
  const yourSkill =
    direction === 'incoming' ? request.requestedSkill : request.offeredSkill;

  return (
    <article className="card-surface p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3.5">
          <Link to={`/profile/${otherUser.id}`}>
            <Avatar user={otherUser} size="md" />
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/profile/${otherUser.id}`}
                className="font-display text-base font-bold text-charcoal hover:text-forest hover:underline"
              >
                {otherUser.name}
              </Link>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${status.className}`}
              >
                {request.status === 'pending' && <Clock className="h-3 w-3" />}
                {request.status === 'accepted' && <Check className="h-3 w-3" />}
                {request.status === 'rejected' && <X className="h-3 w-3" />}
                {status.label}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted">
              {otherUser.role} • {otherUser.location}
            </p>
          </div>
        </div>

        <span className="text-xs text-muted">
          {new Date(request.createdAt).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
          })}
        </span>
      </div>

      {/* Exchange Pair */}
      <div className="mt-4 grid gap-2 rounded-xl bg-canvas p-3.5 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            {otherUser.name.split(' ')[0]}&apos;s skill
          </p>
          <p className="text-sm font-semibold text-forest">{theirSkill}</p>
        </div>
        <div className="hidden justify-center sm:flex">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-forest shadow-sm">
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </div>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Your skill
          </p>
          <p className="text-sm font-semibold text-charcoal">{yourSkill}</p>
        </div>
      </div>

      {/* Message */}
      <p className="mt-3.5 text-sm leading-relaxed text-charcoal/85">
        &ldquo;{request.message}&rdquo;
      </p>

      {/* Incoming Actions */}
      {direction === 'incoming' && request.status === 'pending' && (
        <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#EDF1EC] pt-4">
          <button
            type="button"
            onClick={() => onAccept(request.id)}
            className="btn-primary !py-2 text-xs"
          >
            <Check className="h-4 w-4" />
            Accept Swap
          </button>
          <button
            type="button"
            onClick={() => onReject(request.id)}
            className="btn-secondary !py-2 text-xs hover:!border-red-200 hover:!bg-red-50 hover:!text-red-700"
          >
            <X className="h-4 w-4" />
            Decline
          </button>
        </div>
      )}
    </article>
  );
}
