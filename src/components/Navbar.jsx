import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  Compass,
  Inbox,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  PlusCircle,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';

export default function Navbar() {
  const { currentUser, incomingRequests, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const pendingIncomingCount = incomingRequests.filter((r) => r.status === 'pending').length;

  const navItems = [
    { to: '/explore', label: 'Explore Skills', icon: Compass },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    {
      to: '/requests',
      label: 'My Requests',
      icon: Inbox,
      badge: pendingIncomingCount,
    },
    { to: '/create-skill', label: 'Offer a Skill', icon: PlusCircle },
  ];

  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-forest text-white'
        : 'text-charcoal/80 hover:bg-[#EAEFE7] hover:text-forest'
    }`;

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3E8E1] bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-lime shadow-sm transition-transform duration-150 group-hover:scale-105">
            <ArrowLeftRight className="h-4.5 w-4.5" strokeWidth={2.4} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-forest">
              SkillSwap
            </span>
            <span className="hidden text-[10px] font-medium text-muted sm:block">
              Peer Skill Exchange
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-lime px-1.5 text-[11px] font-bold text-forest">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {currentUser ? (
            <>
              <Link
                to={`/profile/${currentUser.id}`}
                className="flex items-center gap-2.5 rounded-full border border-[#DCE2DC] bg-white py-1 pl-1.5 pr-3.5 transition-colors hover:border-forest/30"
              >
                <Avatar user={currentUser} size="sm" className="!h-7 !w-7 !text-[11px]" />
                <span className="text-sm font-medium text-charcoal">{currentUser.name}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Sign out of demo session"
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-muted transition-colors hover:bg-[#EAEFE7] hover:text-charcoal"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="btn-secondary !py-2 !px-4">
                <LogIn className="h-4 w-4" />
                <span>Demo Login</span>
              </Link>
              <Link to="/register" className="btn-primary !py-2 !px-4">
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#DCE2DC] bg-white p-2 text-charcoal md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E3E8E1] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={linkClass}
                >
                  <Icon className="h-4 w-4" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge > 0 && (
                    <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-lime px-1.5 text-[11px] font-bold text-forest">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>

          <div className="mt-4 border-t border-[#E5EAE4] pt-4">
            {currentUser ? (
              <div className="flex items-center justify-between">
                <Link
                  to={`/profile/${currentUser.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <Avatar user={currentUser} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{currentUser.name}</p>
                    <p className="text-xs text-muted">View profile</p>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn-secondary !py-1.5 !px-3 text-xs"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary text-center"
                >
                  Demo Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary text-center"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
