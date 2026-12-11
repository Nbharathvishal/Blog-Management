'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { blogService } from '@/services/blog.service';
import { getImageUrl } from '@/services/api';
import { LoadingSpinner, StateMessage } from '@/components/ui/StateMessage';
import { DeleteConfirmModal } from '@/components/admin/DeleteConfirmModal';
import type { Blog } from '@/types/blog';

export default function AdminOverviewPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [totalBlogs, setTotalBlogs] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Blog | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function loadSummary() {
      setLoading(true);
      setError(null);
      try {
        const res = await blogService.list(1, 5);
        setBlogs(res.data || []);
        setTotalBlogs(res.pagination?.total ?? (res.data?.length || 0));
      } catch (err: any) {
        setError(err?.message || 'Unable to load dashboard data.');
      } finally {
        setLoading(false);
      }
    }
    loadSummary();
  }, []);

  const currentMonth = new Date().toISOString().slice(0, 7);
  const thisMonthCount = blogs.filter((b) =>
    b.publish_date?.startsWith(currentMonth)
  ).length;

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await blogService.remove(deleteTarget.id);
      setBlogs((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      setTotalBlogs((prev) => Math.max(0, prev - 1));
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err?.message || 'Failed to delete blog post.');
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-primary sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-0.5 text-sm text-muted">Welcome back, Admin!</p>
        </div>

        <div className="flex items-center gap-3">
          <div
            aria-label="Admin profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-bold text-white shadow-sm"
          >
            A
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading dashboard..." />
      ) : error ? (
        <StateMessage
          variant="error"
          title="Dashboard unavailable"
          description={error}
        />
      ) : (
        <>
          {/* Stat Cards */}
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-white shadow-sm">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted">Total Blogs</p>
                <p className="text-2xl font-extrabold text-ink">{totalBlogs}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-success text-white shadow-sm">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted">Published</p>
                <p className="text-2xl font-extrabold text-ink">{totalBlogs}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted">This Month</p>
                <p className="text-2xl font-extrabold text-ink">
                  {thisMonthCount}
                </p>
              </div>
            </div>
          </div>

          {/* Recent Blogs Table */}
          <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-lg font-bold text-ink">Recent Blogs</h2>
              <Link
                href="/admin/blogs"
                className="rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-secondary/90"
              >
                View All &rarr;
              </Link>
            </div>

            {blogs.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted">
                No blog posts yet. Click &ldquo;Add Blog&rdquo; in the sidebar to create one.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-slate-50 text-xs uppercase tracking-wider text-muted">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Title</th>
                      <th className="px-6 py-3 font-semibold">Date</th>
                      <th className="px-6 py-3 font-semibold">Status</th>
                      <th className="px-6 py-3 text-right font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {blogs.map((blog) => (
                      <tr key={blog.id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={getImageUrl(blog.image)}
                              alt={blog.title}
                              className="h-10 w-12 shrink-0 rounded-lg border border-border object-cover bg-slate-100"
                            />
                            <Link
                              href={`/blogs/${blog.id}`}
                              className="font-semibold text-ink hover:text-secondary hover:underline line-clamp-1"
                            >
                              {blog.title}
                            </Link>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-6 py-3.5 text-muted">
                          {blog.publish_date}
                        </td>
                        <td className="whitespace-nowrap px-6 py-3.5">
                          <span className="inline-flex rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">
                            Published
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-6 py-3.5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <Link
                              href={`/admin/blogs/edit/${blog.id}`}
                              aria-label={`Edit ${blog.title}`}
                              className="rounded-lg p-1.5 text-secondary hover:bg-secondary/10"
                            >
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </Link>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(blog)}
                              aria-label={`Delete ${blog.title}`}
                              className="rounded-lg p-1.5 text-danger hover:bg-danger/10"
                            >
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      {deleteTarget && (
        <DeleteConfirmModal
          blogTitle={deleteTarget.title}
          isDeleting={isDeleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
