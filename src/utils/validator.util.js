/**
 * Validator utility for BFHL API
 * Validates all input parameters and data types
 */

/**
 * Validate request body - exactly one key should exist
 * @param {Object} body - Request body
 * @returns {Object} - {isValid: boolean, error: string|null}
 */
const validateRequestBody = (body) => {
  if (!body || typeof body !== 'object') {
    return {
      isValid: false,
      error: 'Request body must be a valid JSON object'
    };
  }

  const keys = Object.keys(body);
  
  if (keys.length === 0) {
    return {
      isValid: false,
      error: 'Request body must contain exactly one key (fibonacci, prime, lcm, hcf, or ai)'
    };
  }

  if (keys.length > 1) {
    return {
      isValid: false,
      error: 'Request body must contain exactly one key (fibonacci, prime, lcm, hcf, or ai)'
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate fibonacci input
 * @param {any} n - Input value
 * @returns {Object} - {isValid: boolean, error: string|null}
 */
const validateFibonacci = (n) => {
  if (typeof n !== 'number' || !Number.isInteger(n)) {
    return {
      isValid: false,
      error: 'fibonacci value must be an integer'
    };
  }

  if (n < 0) {
    return {
      isValid: false,
      error: 'fibonacci value must be a non-negative integer'
    };
  }

  if (n > 100) {
    return {
      isValid: false,
      error: 'fibonacci value must not exceed 100'
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate prime input
 * @param {any} arr - Input array
 * @returns {Object} - {isValid: boolean, error: string|null}
 */
const validatePrime = (arr) => {
  if (!Array.isArray(arr)) {
    return {
      isValid: false,
      error: 'prime value must be an array of integers'
    };
  }

  if (arr.length === 0) {
    return {
      isValid: false,
      error: 'prime array cannot be empty'
    };
  }

  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== 'number' || !Number.isInteger(arr[i])) {
      return {
        isValid: false,
        error: `prime array must contain only integers, got invalid value at index ${i}`
      };
    }

    if (arr[i] < 1) {
      return {
        isValid: false,
        error: `prime array values must be positive integers, got ${arr[i]}`
      };
    }
  }

  return { isValid: true, error: null };
};

/**
 * Validate lcm input
 * @param {any} arr - Input array
 * @returns {Object} - {isValid: boolean, error: string|null}
 */
const validateLcm = (arr) => {
  if (!Array.isArray(arr)) {
    return {
      isValid: false,
      error: 'lcm value must be an array of integers'
    };
  }

  if (arr.length === 0) {
    return {
      isValid: false,
      error: 'lcm array cannot be empty'
    };
  }

  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== 'number' || !Number.isInteger(arr[i])) {
      return {
        isValid: false,
        error: `lcm array must contain only integers, got invalid value at index ${i}`
      };
    }

    if (arr[i] < 1) {
      return {
        isValid: false,
        error: `lcm array values must be positive integers, got ${arr[i]}`
      };
    }
  }

  return { isValid: true, error: null };
};

/**
 * Validate hcf input
 * @param {any} arr - Input array
 * @returns {Object} - {isValid: boolean, error: string|null}
 */
const validateHcf = (arr) => {
  if (!Array.isArray(arr)) {
    return {
      isValid: false,
      error: 'hcf value must be an array of integers'
    };
  }

  if (arr.length === 0) {
    return {
      isValid: false,
      error: 'hcf array cannot be empty'
    };
  }

  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== 'number' || !Number.isInteger(arr[i])) {
      return {
        isValid: false,
        error: `hcf array must contain only integers, got invalid value at index ${i}`
      };
    }

    if (arr[i] < 1) {
      return {
        isValid: false,
        error: `hcf array values must be positive integers, got ${arr[i]}`
      };
    }
  }

  return { isValid: true, error: null };
};

/**
 * Validate AI input
 * @param {any} question - Input question
 * @returns {Object} - {isValid: boolean, error: string|null}
 */
const validateAi = (question) => {
  if (typeof question !== 'string') {
    return {
      isValid: false,
      error: 'ai value must be a string'
    };
  }

  if (question.trim().length === 0) {
    return {
      isValid: false,
      error: 'ai question cannot be empty'
    };
  }

  if (question.length > 500) {
    return {
      isValid: false,
      error: 'ai question must not exceed 500 characters'
    };
  }

  return { isValid: true, error: null };
};

module.exports = {
  validateRequestBody,
  validateFibonacci,
  validatePrime,
  validateLcm,
  validateHcf,
  validateAi
};
