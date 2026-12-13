import React from 'react';

export default function CategoryFilter({ categories, selected, onSelect }) {
  const allOptions = ['All', ...categories];

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
      {allOptions.map((category) => {
        const active = selected === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              active
                ? 'bg-forest text-white shadow-sm'
                : 'border border-[#DCE2DC] bg-white text-muted hover:border-forest/30 hover:text-forest'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
