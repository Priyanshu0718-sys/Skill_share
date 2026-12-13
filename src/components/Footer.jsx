import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { resetDemoData } = useApp();

  return (
    <footer className="mt-16 border-t border-[#E3E8E1] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest text-lime">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
              <span className="font-display text-lg font-bold text-forest">SkillSwap</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              A reciprocal peer-to-peer learning network. Trade what you know and learn
              what you don&apos;t—no fees, just shared curiosity.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                Platform
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <Link to="/explore" className="hover:text-forest">
                    Explore Skills
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-forest">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/create-skill" className="hover:text-forest">
                    Offer a Skill
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                Swaps
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <Link to="/requests" className="hover:text-forest">
                    My Requests
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-forest">
                    Demo Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-forest">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                Demo Controls
              </h4>
              <p className="mt-3 text-xs text-muted">
                Changes are saved locally in your browser.
              </p>
              <button
                type="button"
                onClick={resetDemoData}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-[#DCE2DC] px-3 py-1.5 text-xs font-medium text-charcoal transition-colors hover:bg-canvas"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo Data
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#EDF1EC] pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SkillSwap. Frontend Prototype (LocalStorage Demo).</p>
          <p>Built for reciprocal community learning.</p>
        </div>
      </div>
    </footer>
  );
}
