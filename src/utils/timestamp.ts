/**
 * Generates timestamp in Memobird API format (YYYY-MM-DD HH:mm:ss)
 *
 * @param date - Date object to format (defaults to current date/time)
 * @returns Formatted timestamp string
 *
 * @example
 * ```typescript
 * const timestamp = generateTimestamp();
 * console.log(timestamp); // '2025-12-29 14:30:45'
 * ```
 */
export function generateTimestamp(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

/**
 * Validates if a string matches Memobird timestamp format
 *
 * @param timestamp - Timestamp string to validate
 * @returns true if valid format, false otherwise
 *
 * @example
 * ```typescript
 * isValidTimestamp('2025-12-29 14:30:45'); // true
 * isValidTimestamp('2025/12/29 14:30:45'); // false
 * ```
 */
export function isValidTimestamp(timestamp: string): boolean {
  const pattern = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;
  return pattern.test(timestamp);
}
