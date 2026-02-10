/**
 * Fibonacci service
 * Calculates the Fibonacci series up to n numbers
 */

/**
 * Generate Fibonacci series
 * @param {number} n - Number of Fibonacci numbers to generate
 * @returns {number[]} - Array of first n Fibonacci numbers
 */
const generateFibonacci = (n) => {
  if (n === 0) return [];
  if (n === 1) return [0];
  
  const fibonacci = [0, 1];
  
  for (let i = 2; i < n; i++) {
    fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
  }
  
  return fibonacci.slice(0, n);
};

module.exports = {
  generateFibonacci
};
