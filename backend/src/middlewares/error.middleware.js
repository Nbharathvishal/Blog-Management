const multer = require('multer');
const { safeRemoveUploadedFile } = require('./upload.middleware');

function notFoundHandler(_req, res) {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    errors: [],
  });
}

function errorHandler(err, req, res, _next) {
  if (req.file) {
    safeRemoveUploadedFile(`/uploads/blogs/${req.file.filename}`);
  }

  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        success: false,
        message: 'Uploaded file exceeds the 5MB size limit.',
        errors: [{ field: 'image', message: 'Image must be 5MB or smaller.' }],
      });
    }
    return res.status(400).json({
      success: false,
      message: err.message || 'File upload error.',
      errors: [{ field: 'image', message: err.message }],
    });
  }

  const statusCode = err.statusCode || 500;
  if (statusCode >= 500) {
    console.error('[Server Error]', err.message);
  }

  res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? 'An unexpected server error occurred.'
        : err.message || 'Request failed.',
    errors: err.errors || [],
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
