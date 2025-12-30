/**
 * Memobird SDK - TypeScript SDK for Memobird (咕咕机) thermal printer API
 *
 * @example
 * ```typescript
 * import { MemobirdClient } from 'memobirdsdk';
 *
 * const client = new MemobirdClient({ ak: 'your-access-key' });
 * const bindResult = await client.bindUser('device-id', 'user-123');
 * await client.printText('Hello World!', 'device-id', bindResult.showapi_userid!);
 * ```
 *
 * @module memobirdsdk
 */

// Main client
export { MemobirdClient } from './client.js';

// Types
export type * from './types/index.js';

// Utilities
export {
  textToGBKBase64,
  gbkBase64ToText,
  generateTimestamp,
  isValidTimestamp,
  formatTextContent,
  formatImageContent,
  formatMixedContent,
  isValidBase64Image,
  stripDataUrlPrefix,
  imageFileToBase64,
  RetryStrategy,
} from './utils/index.js';

// Errors
export { MemobirdError, APIError, NetworkError, ValidationError } from './errors/index.js';

// Constants
export { BASE_URL, DEFAULT_TIMEOUT, DEFAULT_RETRY_CONFIG, API_SUCCESS_CODE } from './constants.js';

// Default export
export { MemobirdClient as default } from './client.js';
