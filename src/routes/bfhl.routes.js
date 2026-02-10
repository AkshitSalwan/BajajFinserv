/**
 * BFHL endpoint routes
 */

const express = require('express');
const router = express.Router();
const bfhlController = require('../controllers/bfhl.controller');

// POST /bfhl
router.post('/bfhl', bfhlController.handleBfhl);

module.exports = router;
