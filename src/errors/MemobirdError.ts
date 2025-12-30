/**
 * Base error class for all Memobird SDK errors
 */
export class MemobirdError extends Error {
  /**
   * Creates a new MemobirdError
   * @param message - Error message
   * @param code - Optional error code
   */
  constructor(
    message: string,
    public code?: string,
  ) {
    super(message);
    this.name = 'MemobirdError';
    Error.captureStackTrace(this, this.constructor);
  }
}
