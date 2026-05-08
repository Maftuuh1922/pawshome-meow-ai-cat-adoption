import React from 'react';
import { Link } from 'react-router-dom';
import { Cat } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-navy border-b-4 border-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-yellow p-2 rounded-2xl border-4 border-navy shadow-hard group-hover:-translate-y-1 transition-transform">
              <Cat className="w-8 h-8 text-navy" />
            </div>
            <span className="text-2xl font-black text-navy dark:text-white tracking-tight">
              PawsHome
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/adopt" className="text-lg font-bold text-navy dark:text-white hover:text-coral transition-colors">
              Adopt
            </Link>
            <Link to="/rescue" className="text-lg font-bold text-navy dark:text-white hover:text-coral transition-colors">
              Rescue
            </Link>
            <Link to="/community" className="text-lg font-bold text-navy dark:text-white hover:text-coral transition-colors">
              Community
            </Link>
            <ThemeToggle className="relative top-0 right-0" />
          </nav>
        </div>
      </div>
    </header>
  );
}