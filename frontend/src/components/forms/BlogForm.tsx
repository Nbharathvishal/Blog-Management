'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { getImageUrl } from '@/services/api';
import {
  validateBlogForm,
  type ValidationErrors,
} from '@/lib/validations/blog.validation';
import type { Blog, BlogFormValues } from '@/types/blog';

interface BlogFormProps {
  initialData?: Blog;
  onSubmit: (values: BlogFormValues) => Promise<void>;
  submitLabel: string;
}

export function BlogForm({
  initialData,
  onSubmit,
  submitLabel,
}: BlogFormProps) {
  const isCreate = !initialData;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(
    initialData?.description || ''
  );
  const [publishDate, setPublishDate] = useState(
    initialData?.publish_date || new Date().toISOString().slice(0, 10)
  );
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(
    initialData?.image ? getImageUrl(initialData.image) : ''
  );
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const applyFile = (file: File | null) => {
    setImageFile(file);
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    } else if (initialData?.image) {
      setPreviewUrl(getImageUrl(initialData.image));
    } else {
      setPreviewUrl('');
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    applyFile(e.target.files?.[0] || null);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] || null;
    if (file) applyFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const values: BlogFormValues = {
      title,
      description,
      publish_date: publishDate,
      image: imageFile,
    };

    const validationErrors = validateBlogForm(values, { isCreate });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (err: any) {
      if (err?.errors && Array.isArray(err.errors) && err.errors.length > 0) {
        const mapped: ValidationErrors = {};
        for (const item of err.errors) {
          if (item.field && item.message) {
            mapped[item.field as keyof ValidationErrors] = item.message;
          }
        }
        setErrors((prev) => ({ ...prev, ...mapped }));
      }
      setServerError(err?.message || 'Failed to save blog post.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8"
    >
      <div className="flex items-center gap-3 border-b border-border pb-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-sm font-bold text-white">
          {isCreate ? '+' : '✎'}
        </span>
        <h2 className="text-lg font-bold text-primary">
          {isCreate ? 'Create New Blog' : 'Edit Blog'}
        </h2>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {serverError}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-semibold text-ink">
          Title <span className="text-danger">*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter blog title"
          maxLength={255}
          className="mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
        />
        {errors.title && (
          <p className="mt-1.5 text-xs font-medium text-danger">
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-semibold text-ink"
        >
          Description <span className="text-danger">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={6}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write your blog content here..."
          className="mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
        />
        {errors.description && (
          <p className="mt-1.5 text-xs font-medium text-danger">
            {errors.description}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="image" className="block text-sm font-semibold text-ink">
          {isCreate ? (
            <>
              Image <span className="text-danger">*</span>
            </>
          ) : (
            'Current Image'
          )}
        </label>

        <input
          ref={fileInputRef}
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          className="hidden"
        />

        {previewUrl ? (
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <div className="overflow-hidden rounded-xl border border-border bg-slate-50 w-44 h-28">
              <img
                src={previewUrl}
                alt="Selected blog preview"
                className="h-full w-full object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-xl border border-border bg-white px-4 py-2 text-xs font-semibold text-ink shadow-sm hover:bg-slate-50"
            >
              Change Image
            </button>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
              isDragging
                ? 'border-secondary bg-secondary/5'
                : 'border-border bg-slate-50/60 hover:border-secondary/60'
            }`}
          >
            <svg
              className="h-8 w-8 text-secondary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className="mt-2 text-sm font-semibold text-secondary">
              Click to upload image
            </p>
            <p className="mt-0.5 text-xs text-muted">
              (or drag and drop) &bull; JPEG, PNG, WebP up to 5MB
            </p>
          </div>
        )}

        {errors.image && (
          <p className="mt-1.5 text-xs font-medium text-danger">
            {errors.image}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="publish_date"
          className="block text-sm font-semibold text-ink"
        >
          Publish Date <span className="text-danger">*</span>
        </label>
        <input
          id="publish_date"
          name="publish_date"
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 sm:max-w-xs"
        />
        {errors.publish_date && (
          <p className="mt-1.5 text-xs font-medium text-danger">
            {errors.publish_date}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-secondary px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          {submitting ? 'Saving...' : submitLabel}
        </button>
        <Link
          href="/admin/blogs"
          className="rounded-xl border border-border bg-white px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
