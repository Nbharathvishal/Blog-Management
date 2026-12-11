'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-black text-white shadow-sm transition-transform group-hover:scale-105">
            B
          </span>
          <span>
            Blog<span className="text-secondary">Hub</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              !isAdmin
                ? 'bg-secondary/10 text-secondary'
                : 'text-muted hover:bg-slate-100 hover:text-ink'
            }`}
          >
            Explore
          </Link>
          <Link
            href="/admin"
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              isAdmin
                ? 'bg-primary text-white shadow-sm'
                : 'border border-border bg-white text-primary hover:border-primary/30 hover:bg-primary/5'
            }`}
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
