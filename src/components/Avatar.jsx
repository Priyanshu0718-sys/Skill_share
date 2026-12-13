import React from 'react';

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Avatar({ user, size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-9 w-9 text-xs',
    md: 'h-11 w-11 text-sm',
    lg: 'h-16 w-16 text-lg',
    xl: 'h-20 w-20 text-xl',
  };

  const bg = user?.avatarColor || '#1D3F32';
  const accent = user?.avatarAccent || '#D9F27A';

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold tracking-tight select-none ring-2 ring-white shadow-sm ${sizes[size] || sizes.md} ${className}`}
      style={{ backgroundColor: bg, color: accent }}
      aria-label={user?.name || 'User avatar'}
    >
      <span>{getInitials(user?.name)}</span>
    </div>
  );
}
