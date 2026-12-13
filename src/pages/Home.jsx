import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Globe2,
  Music,
  Palette,
  Sparkles,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SkillCard from '../components/SkillCard';
import { isMutualMatchWithUser } from '../services/matching';

const CATEGORY_CARDS = [
  { name: 'Technology', icon: Code2, count: 'Python, Web Dev, Data' },
  { name: 'Music', icon: Music, count: 'Guitar, Piano, Audio' },
  { name: 'Creative', icon: Palette, count: 'UI/UX, Video, Photo' },
  { name: 'Languages', icon: Globe2, count: 'French, Spanish, ESL' },
  { name: 'Business', icon: Briefcase, count: 'Speaking, Excel, Ops' },
  { name: 'Other', icon: BookOpen, count: 'Coaching, Crafts, More' },
];

const STEPS = [
  {
    step: '01',
    title: 'List what you can teach',
    description:
      'Share a practical skill you know well—from Python scripting to acoustic guitar—and note what you hope to learn in return.',
  },
  {
    step: '02',
    title: 'Discover reciprocal matches',
    description:
      'Browse the community or check your Dashboard for mutual matches where both peers have something the other wants.',
  },
  {
    step: '03',
    title: 'Propose a swap & learn',
    description:
      'Send a quick swap proposal with your preferred format. Once accepted, meet online or locally and trade sessions directly.',
  },
];

export default function Home() {
  const { skills, users, currentUser, openSwapModal, getUserById } = useApp();
  const navigate = useNavigate();

  const featuredSkills = skills.filter((s) => s.featured).slice(0, 3);
  const displaySkills = featuredSkills.length > 0 ? featuredSkills : skills.slice(0, 3);

  const handlePropose = (owner, skillTitle) => {
    const opened = openSwapModal({ user: owner, requestedSkill: skillTitle });
    if (!opened) {
      navigate('/login');
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE2DC] bg-white px-3.5 py-1.5 text-xs font-semibold text-forest shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-pine" />
              <span>Peer-to-peer skill exchange • Zero money required</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Trade what you know.{' '}
              <span className="text-forest">Learn what you don&apos;t.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              SkillSwap connects curious learners for direct, reciprocal 1-on-1 skill
              exchanges. Teach Python for guitar lessons, trade UI design critiques for
              conversational French, and grow together.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/explore" className="btn-primary !px-6 !py-3 text-sm">
                Explore Skills
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={currentUser ? '/dashboard' : '/register'}
                className="btn-accent !px-6 !py-3 text-sm"
              >
                Start Swapping
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-pine" />
                Mutual skill matching
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-pine" />
                Online or local meetups
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-pine" />
                100% reciprocal community
              </span>
            </div>
          </div>

          {/* Interactive Example Exchange Card */}
          <div className="card-surface relative overflow-hidden p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                Example Skill Exchange
              </span>
              <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-forest">
                Mutual Match
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-[#E5EAE4] bg-canvas p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted">Maya Lin • San Francisco</p>
                    <p className="mt-0.5 font-display text-base font-bold text-charcoal">
                      Teaches Python programming
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#EDF3EE] px-2.5 py-1 text-xs font-semibold text-forest">
                    Advanced
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted">
                  Wants to learn: <strong className="text-forest">Acoustic Guitar</strong>
                </p>
              </div>

              <div className="flex justify-center">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-lime shadow-sm">
                  <ArrowLeftRight className="h-4 w-4" />
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5EAE4] bg-canvas p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted">Lucas Bennett • Austin</p>
                    <p className="mt-0.5 font-display text-base font-bold text-charcoal">
                      Teaches Guitar
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#EDF3EE] px-2.5 py-1 text-xs font-semibold text-forest">
                    Expert
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted">
                  Wants to learn: <strong className="text-forest">Python programming</strong>
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EDF1EC] pt-4 text-xs text-muted">
              <span>No invoices. Just 1 hour for 1 hour.</span>
              <Link
                to="/explore"
                className="font-semibold text-forest hover:underline"
              >
                Browse {skills.length} live skills →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Statistics (Sample Data) */}
      <section className="border-y border-[#E3E8E1] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Community Snapshot (Sample Data)
              </p>
            </div>
            <div className="grid w-full grid-cols-2 gap-6 sm:w-auto sm:grid-cols-4 sm:gap-10">
              <div>
                <p className="font-display text-2xl font-extrabold text-forest">
                  {users.length}+
                </p>
                <p className="text-xs text-muted">Active Demo Members</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-forest">
                  {skills.length}
                </p>
                <p className="text-xs text-muted">Listed Skill Offers</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-forest">93</p>
                <p className="text-xs text-muted">Sample Swaps Completed</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-forest">\$0</p>
                <p className="text-xs text-muted">Platform Fees</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Skill Listings */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-pine">
              Featured Listings
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">
              Skills ready to trade right now
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
          >
            View all skills
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displaySkills.map((skill) => {
            const owner = getUserById(skill.userId);
            const isSelf = currentUser?.id === owner?.id;
            const mutual = Boolean(isMutualMatchWithUser(currentUser, owner, skills));
            return (
              <SkillCard
                key={skill.id}
                skill={skill}
                owner={owner}
                isCurrentUserOwner={isSelf}
                isMutualMatch={mutual}
                onProposeSwap={handlePropose}
              />
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-forest p-8 text-white sm:p-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-lime">
              <Users className="h-3.5 w-3.5" />
              How SkillSwap Works
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Three simple steps to your first skill exchange
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <span className="font-display text-sm font-bold text-lime">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Skill Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-pine">
            Explore by Category
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">
            Popular skill categories
          </h2>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_CARDS.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/explore?category=${encodeURIComponent(cat.name)}`}
                className="card-surface group flex items-center justify-between p-5 transition-all hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-card-hover"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF3EE] text-forest transition-colors group-hover:bg-forest group-hover:text-lime">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-charcoal">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-muted">{cat.count}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-forest" />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
