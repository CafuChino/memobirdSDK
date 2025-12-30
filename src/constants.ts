import type { RetryConfig } from './types/index.js';

/**
 * Base URL for Memobird API
 */
export const BASE_URL = 'http://open.memobird.cn/home';

/**
 * Default HTTP request timeout in milliseconds
 */
export const DEFAULT_TIMEOUT = 30000;

/**
 * Default retry configuration
 */
export const DEFAULT_RETRY_CONFIG: Required<RetryConfig> = {
  maxRetries: 3,
  initialDelay: 1000,
  backoffMultiplier: 2,
  maxDelay: 10000,
  retryStatusCodes: [408, 429, 500, 502, 503, 504],
};

/**
 * API success code
 */
export const API_SUCCESS_CODE = 1;
