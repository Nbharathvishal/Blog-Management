import type { BlogFormValues } from '@/types/blog';

export const TITLE_MAX_LENGTH = 255;
export const DESCRIPTION_MAX_LENGTH = 10000;
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export interface ValidationErrors {
  title?: string;
  description?: string;
  publish_date?: string;
  image?: string;
}

export function validateBlogForm(
  values: BlogFormValues,
  { isCreate }: { isCreate: boolean }
): ValidationErrors {
  const errors: ValidationErrors = {};

  const title = values.title.trim();
  if (!title) {
    errors.title = 'Title is required.';
  } else if (title.length > TITLE_MAX_LENGTH) {
    errors.title = `Title must not exceed ${TITLE_MAX_LENGTH} characters.`;
  }

  const description = values.description.trim();
  if (!description) {
    errors.description = 'Description is required.';
  } else if (description.length > DESCRIPTION_MAX_LENGTH) {
    errors.description = `Description must not exceed ${DESCRIPTION_MAX_LENGTH} characters.`;
  }

  if (!values.publish_date) {
    errors.publish_date = 'Publish date is required.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.publish_date)) {
    errors.publish_date = 'Publish date must be in YYYY-MM-DD format.';
  }

  if (isCreate && !values.image) {
    errors.image = 'Featured image is required.';
  } else if (values.image) {
    if (!ALLOWED_IMAGE_TYPES.includes(values.image.type)) {
      errors.image = 'Only JPEG, PNG, and WebP images are allowed.';
    } else if (values.image.size > MAX_IMAGE_SIZE_BYTES) {
      errors.image = 'Image size must be 5MB or smaller.';
    }
  }

  return errors;
}
