/**
 * Express app configuration
 * Main application setup with routes and middleware
 */

const express = require('express');

const healthRoutes = require('./routes/health.routes');
const bfhlRoutes = require('./routes/bfhl.routes');

const app = express();

// Middleware
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ limit: '10kb', extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/', healthRoutes);
app.use('/', bfhlRoutes);

// 404 handler
app.use((req, res) => {
  return res.status(404).json({
    is_success: false,
    official_email: process.env.OFFICIAL_EMAIL || 'user@chitkara.edu.in',
    error: 'Endpoint not found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  
  // Handle JSON parsing errors
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      is_success: false,
      official_email: process.env.OFFICIAL_EMAIL || 'user@chitkara.edu.in',
      error: 'Invalid JSON in request body'
    });
  }

  return res.status(500).json({
    is_success: false,
    official_email: process.env.OFFICIAL_EMAIL || 'user@chitkara.edu.in',
    error: 'Internal server error'
  });
});

module.exports = app;
