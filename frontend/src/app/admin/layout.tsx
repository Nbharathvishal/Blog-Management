'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
  { href: '/admin', label: 'Dashboard', exact: true },
  { href: '/admin/blogs', label: 'Manage Blogs', exact: false },
  { href: '/admin/blogs/create', label: 'Add Blog', exact: true },
  { href: '/admin/settings', label: 'Settings', exact: true },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (isLoginPage) {
      setAuthorized(true);
      return;
    }
    const isLoggedIn = localStorage.getItem('bloghub_admin_auth') === 'true';
    if (!isLoggedIn) {
      router.replace('/admin/login');
    } else {
      setAuthorized(true);
    }
  }, [isLoginPage, pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('bloghub_admin_auth');
    router.push('/admin/login');
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!authorized) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      {/* Dark Navy Sidebar */}
      <aside className="w-full shrink-0 bg-[#0F172A] text-white lg:w-64">
        <div className="flex h-full flex-col justify-between p-5">
          <div>
            <div className="mb-8 px-2">
              <Link href="/admin" className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-base font-black text-white shadow">
                  B
                </span>
                <div>
                  <p className="text-lg font-extrabold leading-none tracking-tight">
                    BlogHub
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Admin Panel</p>
                </div>
              </Link>
            </div>

            <nav aria-label="Admin navigation" className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = item.exact
                  ? pathname === item.href
                  : pathname?.startsWith(item.href) &&
                    pathname !== '/admin/blogs/create';

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-secondary text-white shadow-sm'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

            </nav>
          </div>

          <div className="mt-8 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-red-300 transition-colors hover:bg-danger/20 hover:text-red-200"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 p-5 sm:p-8">{children}</div>
    </div>
  );
}
