import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PlusCircle, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_CATEGORIES } from '../data/mockUsers';
import { isMutualMatchWithUser } from '../services/matching';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import SkillCard from '../components/SkillCard';

export default function Explore() {
  const { skills, currentUser, getUserById, openSwapModal } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategory = searchParams.get('category') || 'All';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    SKILL_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [onlyMatches, setOnlyMatches] = useState(false);

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return skills.filter((skill) => {
      const owner = getUserById(skill.userId);
      if (!owner) return false;

      if (selectedCategory !== 'All' && skill.category !== selectedCategory) {
        return false;
      }

      if (onlyMatches) {
        if (!currentUser || !isMutualMatchWithUser(currentUser, owner, skills)) {
          return false;
        }
      }

      if (!q) return true;

      const haystack = [
        skill.title,
        skill.description,
        skill.category,
        skill.wantInReturn,
        skill.experienceLevel,
        skill.preference,
        skill.location,
        owner.name,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [skills, searchQuery, selectedCategory, onlyMatches, currentUser, getUserById]);

  const handleProposeSwap = (owner, skillTitle) => {
    const opened = openSwapModal({ user: owner, requestedSkill: skillTitle });
    if (!opened) {
      navigate('/login');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-pine">
            Skill Marketplace
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-charcoal">
            Explore Skills
          </h1>
          <p className="mt-1 text-sm text-muted">
            Find peers teaching practical skills and propose a reciprocal 1-on-1 swap.
          </p>
        </div>

        <Link to="/create-skill" className="btn-primary shrink-0">
          <PlusCircle className="h-4 w-4" />
          Offer a Skill
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="card-surface mt-6 space-y-4 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by skill (e.g. Python, Guitar, French), person, or location..."
          />

          {currentUser && (
            <button
              type="button"
              onClick={() => setOnlyMatches((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors shrink-0 ${
                onlyMatches
                  ? 'border-forest bg-lime text-forest'
                  : 'border-[#DCE2DC] bg-white text-charcoal hover:bg-canvas'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Mutual Matches Only
            </button>
          )}
        </div>

        <CategoryFilter
          categories={SKILL_CATEGORIES}
          selected={selectedCategory}
          onSelect={handleSelectCategory}
        />
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-sm text-muted">
        <p>
          Showing <strong className="text-charcoal">{filteredSkills.length}</strong>{' '}
          {filteredSkills.length === 1 ? 'skill listing' : 'skill listings'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </p>
        {(searchQuery || selectedCategory !== 'All' || onlyMatches) && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              handleSelectCategory('All');
              setOnlyMatches(false);
            }}
            className="text-xs font-semibold text-forest hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Skill Grid */}
      {filteredSkills.length > 0 ? (
        <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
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
                onProposeSwap={handleProposeSwap}
              />
            );
          })}
        </div>
      ) : (
        <div className="card-surface mt-6 p-10 text-center">
          <h2 className="font-display text-lg font-bold text-charcoal">
            No matching skill listings found
          </h2>
          <p className="mt-1 text-sm text-muted">
            Try clearing your search term or switching to another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              handleSelectCategory('All');
              setOnlyMatches(false);
            }}
            className="btn-secondary mt-4"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
