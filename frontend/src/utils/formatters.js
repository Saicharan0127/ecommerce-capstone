/**
 * Format numeric price to USD currency string.
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(amount) || 0);
}

/**
 * Format ISO date string into readable date.
 * @param {string} isoString
 * @returns {string}
 */
export function formatDate(isoString) {
  if (!isoString) return "N/A";
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "N/A";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Derive human-friendly stock status badge metadata.
 * @param {number} stock
 * @returns {{ label: string, tone: string }}
 */
export function getStockBadge(stock) {
  if (stock <= 0) {
    return { label: "Out of Stock", tone: "danger" };
  }
  if (stock <= 10) {
    return { label: `Low Stock (${stock})`, tone: "warning" };
  }
  return { label: `In Stock (${stock})`, tone: "success" };
}
