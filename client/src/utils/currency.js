/**
 * Formats integer amount in Indian Rupees with ₹ symbol and en-IN digit grouping (e.g. 4950 -> ₹4,950, 1250000 -> ₹12,50,000)
 * @param {number} amount 
 * @returns {string}
 */
export const formatINR = (amount) => {
  const numericAmount = Math.round(Number(amount) || 0);
  return `₹${numericAmount.toLocaleString('en-IN')}`;
};
