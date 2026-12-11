const express = require('express');
const BlogController = require('../controllers/blog.controller');
const {
  upload,
  verifyUploadedSignature,
} = require('../middlewares/upload.middleware');
const {
  validateIdParam,
  validateBlogBody,
} = require('../middlewares/validation.middleware');

const router = express.Router();

router.get('/', BlogController.list);
router.get('/:id', validateIdParam, BlogController.getById);
router.post(
  '/',
  upload.single('image'),
  verifyUploadedSignature,
  validateBlogBody({ isCreate: true }),
  BlogController.create
);
router.put(
  '/:id',
  validateIdParam,
  upload.single('image'),
  verifyUploadedSignature,
  validateBlogBody({ isCreate: false }),
  BlogController.update
);
router.delete('/:id', validateIdParam, BlogController.remove);

module.exports = router;
