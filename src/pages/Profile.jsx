import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowLeftRight,
  Award,
  Globe,
  MapPin,
  PlusCircle,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isMutualMatchWithUser } from '../services/matching';
import Avatar from '../components/Avatar';
import SkillCard from '../components/SkillCard';

export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, skills, currentUser, openSwapModal, getUserById } = useApp();

  const profileUser = users.find((u) => u.id === id);

  if (!profileUser) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="card-surface p-8">
          <h1 className="font-display text-2xl font-bold text-charcoal">
            Member profile not found
          </h1>
          <p className="mt-2 text-sm text-muted">
            This user may have been removed or the demo data was reset.
          </p>
          <Link to="/explore" className="btn-primary mt-5">
            Back to Explore Skills
          </Link>
        </div>
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === profileUser.id;
  const mutualMatch = isMutualMatchWithUser(currentUser, profileUser, skills);
  const userSkills = skills.filter((s) => s.userId === profileUser.id);

  const handlePropose = (skillTitle) => {
    const opened = openSwapModal({
      user: profileUser,
      requestedSkill: skillTitle || profileUser.skillsOffered?.[0],
      offeredSkill: mutualMatch?.iCanTeachThem?.[0],
    });
    if (!opened) {
      navigate('/login');
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-forest"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Explore
      </Link>

      {/* Profile Header Card */}
      <section className="card-surface mt-4 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <Avatar user={profileUser} size="xl" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">
                  {profileUser.name}
                </h1>
                {mutualMatch && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1 text-xs font-bold text-forest">
                    <Sparkles className="h-3.5 w-3.5" />
                    Mutual Match
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm font-medium text-pine">{profileUser.role}</p>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {profileUser.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5" />
                  Prefers {profileUser.preference}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3.5 w-3.5" />
                  {profileUser.experienceLevel} level
                </span>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            {isOwnProfile ? (
              <Link to="/create-skill" className="btn-primary">
                <PlusCircle className="h-4 w-4" />
                Offer Another Skill
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => handlePropose(profileUser.skillsOffered?.[0])}
                className="btn-primary"
              >
                <ArrowLeftRight className="h-4 w-4" />
                Propose Swap
              </button>
            )}
          </div>
        </div>

        {/* Bio */}
        <p className="mt-6 border-t border-[#EDF1EC] pt-5 text-sm leading-relaxed text-charcoal/90">
          {profileUser.bio}
        </p>

        {/* Skills Offered & Wanted */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-canvas p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Skills Offered
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profileUser.skillsOffered.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-canvas p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Skills Wanted
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profileUser.skillsWanted.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-forest/20 bg-lime/40 px-3.5 py-1.5 text-xs font-semibold text-forest"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Member's Active Skill Listings */}
      <section className="mt-8">
        <h2 className="font-display text-xl font-bold text-charcoal">
          Skill Listings by {profileUser.name.split(' ')[0]} ({userSkills.length})
        </h2>

        {userSkills.length > 0 ? (
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {userSkills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                owner={getUserById(skill.userId)}
                isCurrentUserOwner={isOwnProfile}
                isMutualMatch={Boolean(mutualMatch)}
                onProposeSwap={(_, title) => handlePropose(title)}
              />
            ))}
          </div>
        ) : (
          <div className="card-surface mt-4 p-6 text-sm text-muted">
            No detailed listings published yet. You can still propose a swap based on their
            offered skills above.
          </div>
        )}
      </section>
    </div>
  );
}
