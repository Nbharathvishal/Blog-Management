'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { blogService } from '@/services/blog.service';
import { BlogForm } from '@/components/forms/BlogForm';
import { LoadingSpinner, StateMessage } from '@/components/ui/StateMessage';
import type { Blog, BlogFormValues } from '@/types/blog';

export default function EditBlogPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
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
          setError(err?.message || 'Failed to load blog post.');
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

  const handleUpdate = async (values: BlogFormValues) => {
    if (!id) return;
    await blogService.update(id, values);
    router.push('/admin/blogs');
  };

  if (loading) {
    return <LoadingSpinner label="Loading blog post..." />;
  }

  if (error || !blog) {
    return (
      <StateMessage
        variant="error"
        title="Unable to edit blog"
        description={error || 'Blog post not found.'}
        action={
          <Link
            href="/admin/blogs"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
          >
            Back to Manage Blogs
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary sm:text-3xl">
            Edit Blog Post
          </h1>
          <p className="mt-1 text-sm text-muted">
            Update the post content or replace its featured image.
          </p>
        </div>
        <Link
          href="/admin/blogs"
          className="text-sm font-semibold text-secondary hover:underline"
        >
          &larr; Back to List
        </Link>
      </div>

      <BlogForm
        initialData={blog}
        onSubmit={handleUpdate}
        submitLabel="Save Changes"
      />
    </div>
  );
}
