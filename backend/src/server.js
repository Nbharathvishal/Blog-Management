require('dotenv').config();
const app = require('./app');
const pool = require('./config/database');

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await pool.query('SELECT 1');
    console.log('MySQL connection pool established.');
  } catch (err) {
    console.warn(
      'Warning: Could not verify MySQL connection at startup:',
      err.message
    );
  }

  app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
  });
}

startServer();
