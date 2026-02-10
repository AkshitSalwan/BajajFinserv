/**
 * Prime service
 * Identifies prime numbers from an array
 */

/**
 * Check if a number is prime
 * @param {number} num - Number to check
 * @returns {boolean} - True if number is prime, false otherwise
 */
const isPrime = (num) => {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  
  // Check odd divisors up to sqrt(num)
  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) return false;
  }
  
  return true;
};

/**
 * Filter prime numbers from array
 * @param {number[]} arr - Array of integers
 * @returns {number[]} - Array of prime numbers
 */
const getPrimeNumbers = (arr) => {
  return arr.filter(num => isPrime(num));
};

module.exports = {
  isPrime,
  getPrimeNumbers
};
