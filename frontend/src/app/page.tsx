'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { blogService } from '@/services/blog.service';
import { BlogCard } from '@/components/blog/BlogCard';
import { LoadingSpinner, StateMessage } from '@/components/ui/StateMessage';
import type { Blog } from '@/types/blog';

export default function HomePage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchBlogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await blogService.list();
      setBlogs(res.data || []);
    } catch (err: any) {
      setError(err?.message || 'Unable to load blog posts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return blogs;
    return blogs.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
    );
  }, [blogs, searchQuery]);

  const featuredBlog = !searchQuery.trim() ? filteredBlogs[0] : null;
  const gridBlogs = !searchQuery.trim()
    ? filteredBlogs.slice(1)
    : filteredBlogs;

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-secondary p-8 text-white shadow-lg sm:p-12">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm">
              Editorial &amp; Insights
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Stories, Guides &amp; Ideas
            </h1>
            <p className="mt-3 text-base text-white/80 sm:text-lg">
              Discover curated articles on lifestyle, technology, travel, and
              everyday tips.
            </p>
          </div>

          <div className="w-full lg:max-w-xs">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/60 backdrop-blur-sm focus:border-white focus:bg-white/20 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {loading ? (
        <LoadingSpinner label="Loading blog posts..." />
      ) : error ? (
        <StateMessage
          variant="error"
          title="Could not load blogs"
          description={error}
          action={
            <button
              type="button"
              onClick={fetchBlogs}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
            >
              Try Again
            </button>
          }
        />
      ) : filteredBlogs.length === 0 ? (
        <StateMessage
          title={searchQuery ? 'No matching articles' : 'No blog posts yet'}
          description={
            searchQuery
              ? `No posts matched "${searchQuery}". Try a different keyword.`
              : 'There are no published posts right now. Create your first post from the admin studio.'
          }
          action={
            searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
              >
                Clear Search
              </button>
            ) : (
              <Link
                href="/admin/blogs/create"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
              >
                Create First Post
              </Link>
            )
          }
        />
      ) : (
        <div className="space-y-10">
          {featuredBlog && (
            <section aria-label="Featured post">
              <BlogCard blog={featuredBlog} featured />
            </section>
          )}

          {gridBlogs.length > 0 && (
            <section aria-label="All blog posts" className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-primary">
                  {searchQuery ? 'Search Results' : 'More Articles'}
                </h2>
                <span className="text-xs font-semibold text-muted">
                  {filteredBlogs.length}{' '}
                  {filteredBlogs.length === 1 ? 'article' : 'articles'}
                </span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridBlogs.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
