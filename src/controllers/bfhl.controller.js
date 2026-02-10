/**
 * BFHL Controller
 * Handles POST /bfhl and GET /health endpoints
 */

const validator = require('../utils/validator.util');
const fibonacciService = require('../services/fibonacci.service');
const primeService = require('../services/prime.service');
const mathService = require('../services/math.service');
const aiService = require('../services/ai.service');

const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || 'user@chitkara.edu.in';

/**
 * Health check endpoint
 * GET /health
 */
const healthCheck = (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
};

/**
 * Main BFHL endpoint
 * POST /bfhl
 */
const handleBfhl = async (req, res) => {
  try {
    const { body } = req;

    // Validate request body structure
    const bodyValidation = validator.validateRequestBody(body);
    if (!bodyValidation.isValid) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: bodyValidation.error
      });
    }

    // Get the operation key
    const operationKey = Object.keys(body)[0];
    const operationValue = body[operationKey];

    // Handle fibonacci operation
    if (operationKey === 'fibonacci') {
      const fibValidation = validator.validateFibonacci(operationValue);
      if (!fibValidation.isValid) {
        return res.status(400).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: fibValidation.error
        });
      }

      const result = fibonacciService.generateFibonacci(operationValue);
      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: result
      });
    }

    // Handle prime operation
    if (operationKey === 'prime') {
      const primeValidation = validator.validatePrime(operationValue);
      if (!primeValidation.isValid) {
        return res.status(400).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: primeValidation.error
        });
      }

      const result = primeService.getPrimeNumbers(operationValue);
      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: result
      });
    }

    // Handle lcm operation
    if (operationKey === 'lcm') {
      const lcmValidation = validator.validateLcm(operationValue);
      if (!lcmValidation.isValid) {
        return res.status(400).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: lcmValidation.error
        });
      }

      const result = mathService.calculateLcm(operationValue);
      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: result
      });
    }

    // Handle hcf operation
    if (operationKey === 'hcf') {
      const hcfValidation = validator.validateHcf(operationValue);
      if (!hcfValidation.isValid) {
        return res.status(400).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: hcfValidation.error
        });
      }

      const result = mathService.calculateHcf(operationValue);
      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: result
      });
    }

    // Handle ai operation
    if (operationKey === 'ai') {
      const aiValidation = validator.validateAi(operationValue);
      if (!aiValidation.isValid) {
        return res.status(400).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: aiValidation.error
        });
      }

      try {
        const result = await aiService.getAiResponse(operationValue);
        return res.status(200).json({
          is_success: true,
          official_email: OFFICIAL_EMAIL,
          data: result
        });
      } catch (error) {
        // Handle AI API failures with 502 status
        return res.status(502).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: error.message || 'AI API service unavailable'
        });
      }
    }

    // Invalid operation key
    return res.status(400).json({
      is_success: false,
      official_email: OFFICIAL_EMAIL,
      error: 'Invalid operation. Allowed operations: fibonacci, prime, lcm, hcf, ai'
    });
  } catch (error) {
    // Catch unexpected errors
    console.error('Unexpected error in BFHL handler:', error);
    return res.status(500).json({
      is_success: false,
      official_email: OFFICIAL_EMAIL,
      error: 'Internal server error'
    });
  }
};

module.exports = {
  healthCheck,
  handleBfhl
};
