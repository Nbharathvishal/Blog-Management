const { validateBlogPayload } = require('../validators/blog.validator');
const { safeRemoveUploadedFile } = require('./upload.middleware');

function validateIdParam(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [{ field: 'id', message: 'Blog ID must be a positive integer.' }],
    });
  }
  req.blogId = id;
  next();
}

function validateBlogBody({ isCreate = false } = {}) {
  return (req, res, next) => {
    const result = validateBlogPayload(req.body, {
      isCreate,
      file: req.file || null,
    });

    if (!result.isValid) {
      if (req.file) {
        safeRemoveUploadedFile(`/uploads/blogs/${req.file.filename}`);
      }
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: result.errors,
      });
    }

    req.validatedBlog = result.data;
    next();
  };
}

module.exports = {
  validateIdParam,
  validateBlogBody,
};
