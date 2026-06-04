const express = require('express');
const cors    = require('cors');
const dotenv  = require('dotenv');
const pool    = require('./config/db');

dotenv.config();

// Validate required environment variables
const requiredEnvVars = ['DB_HOST', 'DB_USER', 'DB_NAME'];
const missing = requiredEnvVars.filter(v => !process.env[v]);
if (missing.length > 0) {
  console.error('❌ Missing required environment variables:', missing.join(', '));
  process.exit(1);
}

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin:      process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());

// Test DB connection on startup
pool.getConnection()
  .then(conn => {
    console.log('✅ Connected to MySQL: BTBS');
    conn.release();
  })
  .catch(err => {
    console.error('❌ Could not connect to MySQL:', err.message);
    process.exit(1);
  });

app.use('/api/passengers', require('./routes/passengers'));
app.use('/api/routes',     require('./routes/routes'));
app.use('/api/tickets',    require('./routes/tickets'));
app.use('/api/users',      require('./routes/users'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  const status  = err.status || 500;
  const message = process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message;
  res.status(status).json({ error: true, message });
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
