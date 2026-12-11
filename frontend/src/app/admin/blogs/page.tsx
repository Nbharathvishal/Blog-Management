'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { blogService } from '@/services/blog.service';
import { getImageUrl } from '@/services/api';
import { LoadingSpinner, StateMessage } from '@/components/ui/StateMessage';
import { DeleteConfirmModal } from '@/components/admin/DeleteConfirmModal';
import type { Blog } from '@/types/blog';

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Blog | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadBlogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await blogService.list();
      setBlogs(res.data || []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load blogs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = setTimeout(() => setStatusMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [statusMessage]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await blogService.remove(deleteTarget.id);
      setBlogs((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      setStatusMessage(`Deleted "${deleteTarget.title}" successfully.`);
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary sm:text-3xl">
            Manage Blogs
          </h1>
          <p className="mt-1 text-sm text-muted">
            {blogs.length} {blogs.length === 1 ? 'post' : 'posts'} total
          </p>
        </div>
        <Link
          href="/admin/blogs/create"
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          + Create Blog
        </Link>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="fixed right-5 top-20 z-50 flex items-center gap-3 rounded-lg border border-success/30 bg-white px-4 py-3 text-sm font-medium text-success shadow-lg"
        >
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Dismiss notification"
            className="text-muted hover:text-ink"
          >
            &times;
          </button>
        </div>
      )}

      {loading ? (
        <LoadingSpinner label="Loading blog list..." />
      ) : error ? (
        <StateMessage
          variant="error"
          title="Error loading blogs"
          description={error}
          action={
            <button
              type="button"
              onClick={loadBlogs}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
            >
              Retry
            </button>
          }
        />
      ) : blogs.length === 0 ? (
        <StateMessage
          title="No blogs found"
          description="Get started by creating your first blog post."
          action={
            <Link
              href="/admin/blogs/create"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
            >
              Create Blog
            </Link>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-slate-50 text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3.5 font-semibold">Post</th>
                  <th className="px-4 py-3.5 font-semibold">Publish Date</th>
                  <th className="px-4 py-3.5 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {blogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={getImageUrl(blog.image)}
                          alt={blog.title}
                          className="h-12 w-16 shrink-0 rounded-md border border-border object-cover bg-slate-100"
                        />
                        <div className="min-w-0">
                          <Link
                            href={`/blogs/${blog.id}`}
                            className="font-semibold text-primary hover:text-secondary hover:underline line-clamp-1"
                          >
                            {blog.title}
                          </Link>
                          <p className="mt-0.5 text-xs text-muted line-clamp-1">
                            {blog.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-muted">
                      {blog.publish_date}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/admin/blogs/edit/${blog.id}`}
                          className="rounded-md border border-border bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(blog)}
                          className="rounded-md border border-danger/30 bg-danger/5 px-3 py-1.5 text-xs font-semibold text-danger hover:bg-danger hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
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
