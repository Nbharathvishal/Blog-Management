'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { blogService } from '@/services/blog.service';
import { BlogForm } from '@/components/forms/BlogForm';
import type { BlogFormValues } from '@/types/blog';

export default function CreateBlogPage() {
  const router = useRouter();

  const handleCreate = async (values: BlogFormValues) => {
    await blogService.create(values);
    router.push('/admin/blogs');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary sm:text-3xl">
            Create Blog Post
          </h1>
          <p className="mt-1 text-sm text-muted">
            Fill in the details below to publish a new blog post.
          </p>
        </div>
        <Link
          href="/admin/blogs"
          className="text-sm font-semibold text-secondary hover:underline"
        >
          &larr; Back to List
        </Link>
      </div>

      <BlogForm onSubmit={handleCreate} submitLabel="Publish Blog" />
    </div>
  );
}
