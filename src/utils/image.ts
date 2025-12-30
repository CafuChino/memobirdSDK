import { promises as fs } from 'node:fs';
import { ValidationError } from '../errors/index.js';

/**
 * Validates if a string is a valid Base64 encoded string
 *
 * @param base64String - String to validate
 * @returns true if valid Base64
 *
 * @example
 * ```typescript
 * isValidBase64Image('SGVsbG8gV29ybGQ='); // true
 * isValidBase64Image('not-base64!@#'); // false
 * ```
 */
export function isValidBase64Image(base64String: string): boolean {
  const base64Pattern = /^[A-Za-z0-9+/]+=*$/;
  return base64Pattern.test(base64String) && base64String.length % 4 === 0;
}

/**
 * Strips Base64 data URL prefix if present
 *
 * Removes 'data:image/...;base64,' prefix from data URLs.
 *
 * @param base64String - Base64 string (may include data URL prefix)
 * @returns Clean Base64 string without prefix
 *
 * @example
 * ```typescript
 * stripDataUrlPrefix('data:image/png;base64,iVBORw0KG...');
 * // Returns: 'iVBORw0KG...'
 * ```
 */
export function stripDataUrlPrefix(base64String: string): string {
  const dataUrlPattern = /^data:image\/[a-z]+;base64,/i;
  return base64String.replace(dataUrlPattern, '');
}

/**
 * Reads an image file and converts it to Base64
 *
 * @param filePath - Path to image file
 * @returns Promise resolving to Base64 encoded image
 * @throws {ValidationError} If file cannot be read
 *
 * @example
 * ```typescript
 * const base64 = await imageFileToBase64('./image.jpg');
 * ```
 */
export async function imageFileToBase64(filePath: string): Promise<string> {
  try {
    const buffer = await fs.readFile(filePath);
    return buffer.toString('base64');
  } catch (error) {
    throw new ValidationError(
      `Failed to read image file: ${error instanceof Error ? error.message : String(error)}`,
      'filePath',
    );
  }
}
