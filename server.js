/**
 * Server entry point
 * Loads environment variables and starts the Express server
 */

require('dotenv').config();

const app = require('./src/app');

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Validate required environment variables
if (!process.env.OFFICIAL_EMAIL) {
  console.warn('⚠️  Warning: OFFICIAL_EMAIL not set in environment variables');
}

if (!process.env.GEMINI_API_KEY) {
  console.warn('⚠️  Warning: GEMINI_API_KEY not set in environment variables. AI endpoint will fail.');
}

// Start server
const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║                     BFHL API Server                    ║
╠════════════════════════════════════════════════════════╣
║ Environment: ${NODE_ENV.padEnd(46)}║
║ Port: ${PORT.toString().padEnd(50)}║
║ URL: http://localhost:${PORT}${' '.repeat(35 - PORT.toString().length)}║
╠════════════════════════════════════════════════════════╣
║ Available Endpoints:                                   ║
║ • GET  /health                                         ║
║ • POST /bfhl                                           ║
╚════════════════════════════════════════════════════════╝
  `);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully...');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});
