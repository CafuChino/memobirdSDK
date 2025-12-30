import iconv from 'iconv-lite';
import { ValidationError } from '../errors/index.js';

/**
 * Converts UTF-8 text to GBK encoded Base64 string
 *
 * This is required for Chinese characters in print content according to Memobird API documentation.
 * The API expects Chinese text to be GBK encoded before Base64 conversion.
 *
 * @param text - UTF-8 text to convert
 * @returns GBK Base64 encoded string
 * @throws {ValidationError} If encoding fails
 *
 * @example
 * ```typescript
 * const encoded = textToGBKBase64('你好世界');
 * console.log(encoded); // Outputs GBK Base64 string
 * ```
 */
export function textToGBKBase64(text: string): string {
  try {
    const gbkBuffer = iconv.encode(text, 'gbk');
    return gbkBuffer.toString('base64');
  } catch (error) {
    throw new ValidationError(
      `Failed to encode text to GBK Base64: ${error instanceof Error ? error.message : String(error)}`,
      'text',
    );
  }
}

/**
 * Decodes GBK Base64 string back to UTF-8 text
 *
 * @param gbkBase64 - GBK Base64 encoded string
 * @returns UTF-8 decoded text
 * @throws {ValidationError} If decoding fails
 *
 * @example
 * ```typescript
 * const decoded = gbkBase64ToText(encodedString);
 * console.log(decoded); // Outputs: '你好世界'
 * ```
 */
export function gbkBase64ToText(gbkBase64: string): string {
  try {
    const buffer = Buffer.from(gbkBase64, 'base64');
    return iconv.decode(buffer, 'gbk');
  } catch (error) {
    throw new ValidationError(
      `Failed to decode GBK Base64 to text: ${error instanceof Error ? error.message : String(error)}`,
      'gbkBase64',
    );
  }
}
