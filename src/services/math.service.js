/**
 * Math service
 * Calculates LCM and HCF/GCD for arrays of integers
 */

/**
 * Calculate GCD of two numbers using Euclidean algorithm
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} - GCD of a and b
 */
const gcd = (a, b) => {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
};

/**
 * Calculate HCF (Highest Common Factor) for an array
 * @param {number[]} arr - Array of integers
 * @returns {number} - HCF of all numbers in array
 */
const calculateHcf = (arr) => {
  if (arr.length === 0) return 0;
  if (arr.length === 1) return arr[0];
  
  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = gcd(result, arr[i]);
    if (result === 1) break; // Early exit if HCF becomes 1
  }
  
  return result;
};

/**
 * Calculate LCM of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} - LCM of a and b
 */
const lcmOfTwo = (a, b) => {
  return (a * b) / gcd(a, b);
};

/**
 * Calculate LCM (Least Common Multiple) for an array
 * @param {number[]} arr - Array of integers
 * @returns {number} - LCM of all numbers in array
 */
const calculateLcm = (arr) => {
  if (arr.length === 0) return 0;
  if (arr.length === 1) return arr[0];
  
  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = lcmOfTwo(result, arr[i]);
  }
  
  return result;
};

module.exports = {
  gcd,
  calculateHcf,
  calculateLcm,
  lcmOfTwo
};
