import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, MapPin, Sparkles } from 'lucide-react';
import Avatar from './Avatar';

export default function UserCard({ match, onProposeSwap }) {
  const { user, theyCanTeachMe, iCanTeachThem } = match;

  return (
    <div className="card-surface flex flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Link to={`/profile/${user.id}`} className="flex items-center gap-3 group">
            <Avatar user={user} size="md" />
            <div>
              <h3 className="font-display text-base font-bold text-charcoal group-hover:text-forest group-hover:underline">
                {user.name}
              </h3>
              <p className="text-xs text-muted">{user.role}</p>
            </div>
          </Link>

          <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[11px] font-bold text-forest shrink-0">
            <Sparkles className="h-3 w-3" />
            Mutual Match
          </span>
        </div>

        <p className="mt-2.5 flex items-center gap-1.5 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5" />
          <span>
            {user.location} ({user.preference})
          </span>
        </p>

        <div className="mt-4 space-y-2 rounded-xl bg-canvas p-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-muted">They teach you:</span>
            <span className="font-semibold text-forest">{theyCanTeachMe.join(', ')}</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-muted">You teach them:</span>
            <span className="font-semibold text-charcoal">{iCanTeachThem.join(', ')}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onProposeSwap(user, theyCanTeachMe[0], iCanTeachThem[0])}
          className="btn-primary flex-1 !py-2 text-xs"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          Propose Swap
        </button>
        <Link to={`/profile/${user.id}`} className="btn-secondary !py-2 !px-3.5 text-xs">
          Profile
        </Link>
      </div>
    </div>
  );
}
