import Link from 'next/link';
import { getImageUrl } from '@/services/api';
import type { Blog } from '@/types/blog';

function formatDate(dateStr: string) {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getExcerpt(text: string, maxLength = 130) {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}...`;
}

export function BlogCard({
  blog,
  featured = false,
}: {
  blog: Blog;
  featured?: boolean;
}) {
  if (featured) {
    return (
      <article className="group grid overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl lg:grid-cols-12">
        <Link
          href={`/blogs/${blog.id}`}
          className="relative block aspect-[16/10] overflow-hidden bg-slate-100 lg:col-span-7 lg:aspect-auto lg:min-h-[340px] focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <img
            src={getImageUrl(blog.image)}
            alt={blog.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            Featured
          </span>
        </Link>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <time
              dateTime={blog.publish_date}
              className="inline-block rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary"
            >
              {formatDate(blog.publish_date)}
            </time>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-primary sm:text-3xl">
              <Link
                href={`/blogs/${blog.id}`}
                className="transition-colors hover:text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
              >
                {blog.title}
              </Link>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {getExcerpt(blog.description, 200)}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-border/70">
            <Link
              href={`/blogs/${blog.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary transition-all group-hover:gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
            >
              Read Full Story <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/blogs/${blog.id}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      >
        <img
          src={getImageUrl(blog.image)}
          alt={blog.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <time
          dateTime={blog.publish_date}
          className="text-xs font-semibold uppercase tracking-wider text-secondary"
        >
          {formatDate(blog.publish_date)}
        </time>

        <h2 className="mt-2 text-lg font-bold leading-snug text-primary">
          <Link
            href={`/blogs/${blog.id}`}
            className="transition-colors hover:text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
          >
            {blog.title}
          </Link>
        </h2>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
          {getExcerpt(blog.description)}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
          <Link
            href={`/blogs/${blog.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-secondary transition-all group-hover:gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
          >
            Read More <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
