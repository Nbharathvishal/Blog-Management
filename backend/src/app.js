const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const blogRoutes = require('./routes/blog.routes');
const { UPLOAD_DIR } = require('./middlewares/upload.middleware');
const {
  notFoundHandler,
  errorHandler,
} = require('./middlewares/error.middleware');

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000';
app.use(
  cors({
    origin: allowedOrigin,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  })
);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later.',
    errors: [],
  },
});

app.use('/api/v1', apiLimiter);
app.use(express.json());
app.use('/uploads/blogs', express.static(UPLOAD_DIR));

app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    data: { status: 'ok' },
  });
});

app.use('/api/v1/blogs', blogRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
