const BlogService = require('../services/blog.service');

const BlogController = {
  async list(req, res, next) {
    try {
      const result = await BlogService.listBlogs({
        page: req.query.page,
        limit: req.query.limit,
      });
      res.status(200).json({
        success: true,
        message: 'Blogs retrieved successfully',
        data: result.blogs,
        pagination: result.pagination,
      });
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const blog = await BlogService.getBlogById(req.blogId);
      res.status(200).json({
        success: true,
        message: 'Blog retrieved successfully',
        data: blog,
      });
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const blog = await BlogService.createBlog(req.validatedBlog, req.file);
      res.status(201).json({
        success: true,
        message: 'Blog created successfully',
        data: blog,
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const blog = await BlogService.updateBlog(
        req.blogId,
        req.validatedBlog,
        req.file || null
      );
      res.status(200).json({
        success: true,
        message: 'Blog updated successfully',
        data: blog,
      });
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const result = await BlogService.deleteBlog(req.blogId);
      res.status(200).json({
        success: true,
        message: 'Blog deleted successfully',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = BlogController;
