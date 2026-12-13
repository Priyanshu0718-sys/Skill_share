import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Globe, MapPin, Sparkles } from 'lucide-react';
import Avatar from './Avatar';

export default function SkillCard({
  skill,
  owner,
  isCurrentUserOwner = false,
  isMutualMatch = false,
  onProposeSwap,
}) {
  if (!owner) return null;

  return (
    <article className="card-surface flex h-full flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div>
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#EDF3EE] px-2.5 py-1 text-xs font-semibold text-forest">
            {skill.category}
          </span>

          <div className="flex items-center gap-1.5">
            {isMutualMatch && (
              <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[11px] font-bold text-forest">
                <Sparkles className="h-3 w-3" />
                Mutual Match
              </span>
            )}
            <span className="rounded-full border border-[#E2E8E1] px-2.5 py-0.5 text-[11px] font-medium text-muted">
              {skill.experienceLevel}
            </span>
          </div>
        </div>

        {/* Skill Title & Description */}
        <h3 className="mt-3.5 font-display text-lg font-bold text-charcoal">
          {skill.title}
        </h3>
        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted">
          {skill.description}
        </p>

        {/* Wants in return */}
        <div className="mt-4 rounded-xl bg-canvas px-3.5 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Wants to learn in return
          </p>
          <p className="mt-0.5 text-sm font-semibold text-forest">
            {skill.wantInReturn || 'Open to suggestions'}
          </p>
        </div>
      </div>

      {/* Footer: Author & Action */}
      <div className="mt-5 border-t border-[#EDF1EC] pt-4">
        <div className="flex items-center justify-between gap-3">
          <Link
            to={`/profile/${owner.id}`}
            className="group flex min-w-0 items-center gap-2.5"
          >
            <Avatar user={owner} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-charcoal group-hover:text-forest group-hover:underline">
                {owner.name}
                {isCurrentUserOwner ? ' (You)' : ''}
              </p>
              <p className="flex items-center gap-1 truncate text-xs text-muted">
                {skill.preference === 'Online' ? (
                  <Globe className="h-3 w-3 shrink-0" />
                ) : (
                  <MapPin className="h-3 w-3 shrink-0" />
                )}
                <span className="truncate">
                  {skill.preference} • {skill.location || owner.location}
                </span>
              </p>
            </div>
          </Link>

          {isCurrentUserOwner ? (
            <Link
              to={`/profile/${owner.id}`}
              className="btn-secondary !px-3.5 !py-2 text-xs shrink-0"
            >
              Your Listing
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onProposeSwap(owner, skill.title)}
              className="btn-primary !px-3.5 !py-2 text-xs shrink-0"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Propose Swap
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
