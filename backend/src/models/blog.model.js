const pool = require('../config/database');

const BlogModel = {
  async findAll({ limit = 50, offset = 0 } = {}) {
    const [rows] = await pool.query(
      'SELECT id, title, description, image, publish_date, created_at, updated_at FROM blogs ORDER BY publish_date DESC, id DESC LIMIT ? OFFSET ?',
      [Number(limit), Number(offset)]
    );
    const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM blogs');
    return { rows, total };
  },

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, title, description, image, publish_date, created_at, updated_at FROM blogs WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  async create({ title, description, image, publish_date }) {
    const [result] = await pool.query(
      'INSERT INTO blogs (title, description, image, publish_date) VALUES (?, ?, ?, ?)',
      [title, description, image, publish_date]
    );
    return this.findById(result.insertId);
  },

  async update(id, { title, description, image, publish_date }) {
    await pool.query(
      'UPDATE blogs SET title = ?, description = ?, image = ?, publish_date = ? WHERE id = ?',
      [title, description, image, publish_date, id]
    );
    return this.findById(id);
  },

  async remove(id) {
    const [result] = await pool.query('DELETE FROM blogs WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },
};

module.exports = BlogModel;
