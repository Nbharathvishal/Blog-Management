const TITLE_MAX_LENGTH = 255;
const DESCRIPTION_MAX_LENGTH = 10000;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidDate(dateString) {
  if (!DATE_REGEX.test(dateString)) return false;
  const date = new Date(`${dateString}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return false;
  return date.toISOString().slice(0, 10) === dateString;
}

function validateBlogPayload(body, { isCreate = false, file = null } = {}) {
  const errors = [];

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  if (!title) {
    errors.push({ field: 'title', message: 'Title is required.' });
  } else if (title.length > TITLE_MAX_LENGTH) {
    errors.push({
      field: 'title',
      message: `Title must not exceed ${TITLE_MAX_LENGTH} characters.`,
    });
  }

  const description = typeof body.description === 'string' ? body.description.trim() : '';
  if (!description) {
    errors.push({ field: 'description', message: 'Description is required.' });
  } else if (description.length > DESCRIPTION_MAX_LENGTH) {
    errors.push({
      field: 'description',
      message: `Description must not exceed ${DESCRIPTION_MAX_LENGTH} characters.`,
    });
  }

  const publishDate = typeof body.publish_date === 'string' ? body.publish_date.trim() : '';
  if (!publishDate) {
    errors.push({ field: 'publish_date', message: 'Publish date is required.' });
  } else if (!isValidDate(publishDate)) {
    errors.push({
      field: 'publish_date',
      message: 'Publish date must be a valid date in YYYY-MM-DD format.',
    });
  }

  if (isCreate && !file) {
    errors.push({ field: 'image', message: 'Featured image is required.' });
  }

  return {
    isValid: errors.length === 0,
    errors,
    data: {
      title,
      description,
      publish_date: publishDate,
    },
  };
}

module.exports = {
  TITLE_MAX_LENGTH,
  DESCRIPTION_MAX_LENGTH,
  validateBlogPayload,
};
