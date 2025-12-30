import type { RetryConfig } from '../types/index.js';
import { NetworkError } from '../errors/index.js';

/**
 * Default retry configuration
 */
const DEFAULT_RETRY_CONFIG: Required<RetryConfig> = {
  maxRetries: 3,
  initialDelay: 1000,
  backoffMultiplier: 2,
  maxDelay: 10000,
  retryStatusCodes: [408, 429, 500, 502, 503, 504],
};

/**
 * Retry strategy with exponential backoff
 *
 * Automatically retries failed operations with increasing delays between attempts.
 */
export class RetryStrategy {
  private config: Required<RetryConfig>;

  /**
   * Creates a new RetryStrategy
   *
   * @param config - Retry configuration options
   *
   * @example
   * ```typescript
   * const strategy = new RetryStrategy({
   *   maxRetries: 3,
   *   initialDelay: 1000,
   *   backoffMultiplier: 2
   * });
   * ```
   */
  constructor(config: RetryConfig = {}) {
    this.config = { ...DEFAULT_RETRY_CONFIG, ...config };
  }

  /**
   * Executes a function with retry logic
   *
   * @param fn - Async function to execute
   * @returns Promise with function result
   * @throws Error from the function if all retries are exhausted
   *
   * @example
   * ```typescript
   * const result = await strategy.execute(async () => {
   *   return await someApiCall();
   * });
   * ```
   */
  async execute<T>(fn: () => Promise<T>): Promise<T> {
    let lastError: Error | undefined;

    for (let attempt = 0; attempt <= this.config.maxRetries; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));

        // Don't retry if this was the last attempt
        if (attempt === this.config.maxRetries) {
          throw lastError;
        }

        // Don't retry if error shouldn't trigger retry
        if (!this.shouldRetry(error)) {
          throw lastError;
        }

        // Calculate delay and wait before next attempt
        const delay = this.calculateDelay(attempt);
        await this.sleep(delay);
      }
    }

    // This should never be reached, but TypeScript needs it
    throw lastError || new Error('Unknown error during retry');
  }

  /**
   * Calculates delay for next retry attempt using exponential backoff
   *
   * @param attemptNumber - Current attempt number (0-indexed)
   * @returns Delay in milliseconds
   *
   * @example
   * ```typescript
   * strategy.calculateDelay(0); // 1000ms
   * strategy.calculateDelay(1); // 2000ms
   * strategy.calculateDelay(2); // 4000ms
   * ```
   */
  calculateDelay(attemptNumber: number): number {
    const delay =
      this.config.initialDelay * Math.pow(this.config.backoffMultiplier, attemptNumber);
    return Math.min(delay, this.config.maxDelay);
  }

  /**
   * Determines if error should trigger retry
   *
   * Retries on network errors and specific HTTP status codes (5xx, 408, 429).
   * Does not retry on client errors (4xx except 408, 429).
   *
   * @param error - Error object
   * @returns true if should retry
   */
  shouldRetry(error: unknown): boolean {
    // Always retry NetworkError
    if (error instanceof NetworkError) {
      return true;
    }

    // Retry on specific HTTP status codes
    if (typeof error === 'object' && error !== null && 'statusCode' in error) {
      const statusCode = (error as { statusCode: number }).statusCode;
      return this.config.retryStatusCodes.includes(statusCode);
    }

    // Retry on network-related errors (ECONNRESET, ETIMEDOUT, etc.)
    if (error instanceof Error) {
      const networkErrorCodes = [
        'ECONNRESET',
        'ECONNREFUSED',
        'ETIMEDOUT',
        'ENOTFOUND',
        'ENETUNREACH',
      ];
      return networkErrorCodes.some((code) => error.message.includes(code));
    }

    return false;
  }

  /**
   * Sleep for specified milliseconds
   *
   * @param ms - Milliseconds to sleep
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
