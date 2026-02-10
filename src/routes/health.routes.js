/**
 * Health check routes
 */

const express = require('express');
const router = express.Router();
const bfhlController = require('../controllers/bfhl.controller');

// GET /health
router.get('/health', bfhlController.healthCheck);

module.exports = router;
