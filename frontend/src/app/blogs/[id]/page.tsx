'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { blogService } from '@/services/blog.service';
import { getImageUrl } from '@/services/api';
import { LoadingSpinner, StateMessage } from '@/components/ui/StateMessage';
import type { Blog } from '@/types/blog';

function formatDate(dateStr: string) {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function estimateReadTime(text: string) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export default function BlogDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;

    async function loadBlog() {
      setLoading(true);
      setError(null);
      try {
        const res = await blogService.getById(id);
        if (active) setBlog(res.data);
      } catch (err: any) {
        if (active) {
          setError(
            err?.status === 404
              ? 'This blog post could not be found.'
              : err?.message || 'Failed to load blog post.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBlog();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <LoadingSpinner label="Loading article..." />;
  }

  if (error || !blog) {
    return (
      <StateMessage
        variant="error"
        title="Article unavailable"
        description={error || 'Blog post not found.'}
        action={
          <Link
            href="/"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
          >
            Back to All Blogs
          </Link>
        }
      />
    );
  }

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <nav aria-label="Breadcrumb">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-secondary/40 hover:text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <span aria-hidden="true">&larr;</span> All Articles
        </Link>
      </nav>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <time
            dateTime={blog.publish_date}
            className="rounded-full bg-secondary/10 px-3 py-1 text-secondary"
          >
            {formatDate(blog.publish_date)}
          </time>
          <span className="text-muted">
            {estimateReadTime(blog.description)} min read
          </span>
        </div>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl">
          {blog.title}
        </h1>
      </header>

      <div className="overflow-hidden rounded-2xl border border-border bg-slate-100 shadow-md">
        <img
          src={getImageUrl(blog.image)}
          alt={blog.title}
          className="max-h-[480px] w-full object-cover"
        />
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-10">
        <div className="whitespace-pre-line text-base leading-8 text-ink sm:text-lg">
          {blog.description}
        </div>
      </div>
    </article>
  );
}
