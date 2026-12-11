const BlogModel = require('../models/blog.model');
const { safeRemoveUploadedFile } = require('../middlewares/upload.middleware');

const BlogService = {
  async listBlogs({ page = 1, limit = 50 } = {}) {
    const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 100);
    const safePage = Math.max(Number(page) || 1, 1);
    const offset = (safePage - 1) * safeLimit;
    const { rows, total } = await BlogModel.findAll({ limit: safeLimit, offset });
    return {
      blogs: rows,
      pagination: {
        total,
        page: safePage,
        limit: safeLimit,
        totalPages: Math.ceil(total / safeLimit),
      },
    };
  },

  async getBlogById(id) {
    const blog = await BlogModel.findById(id);
    if (!blog) {
      const err = new Error('Blog post not found.');
      err.statusCode = 404;
      throw err;
    }
    return blog;
  },

  async createBlog(data, file) {
    const imagePath = `/uploads/blogs/${file.filename}`;
    try {
      return await BlogModel.create({
        ...data,
        image: imagePath,
      });
    } catch (err) {
      safeRemoveUploadedFile(imagePath);
      throw err;
    }
  },

  async updateBlog(id, data, file) {
    const existing = await BlogModel.findById(id);
    if (!existing) {
      if (file) {
        safeRemoveUploadedFile(`/uploads/blogs/${file.filename}`);
      }
      const err = new Error('Blog post not found.');
      err.statusCode = 404;
      throw err;
    }

    const newImagePath = file ? `/uploads/blogs/${file.filename}` : existing.image;

    try {
      const updated = await BlogModel.update(id, {
        ...data,
        image: newImagePath,
      });

      if (file && existing.image && existing.image !== newImagePath) {
        safeRemoveUploadedFile(existing.image);
      }

      return updated;
    } catch (err) {
      if (file) {
        safeRemoveUploadedFile(newImagePath);
      }
      throw err;
    }
  },

  async deleteBlog(id) {
    const existing = await BlogModel.findById(id);
    if (!existing) {
      const err = new Error('Blog post not found.');
      err.statusCode = 404;
      throw err;
    }

    await BlogModel.remove(id);
    safeRemoveUploadedFile(existing.image);
    return { id };
  },
};

module.exports = BlogService;
