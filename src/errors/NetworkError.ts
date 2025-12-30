import { MemobirdError } from './MemobirdError.js';

/**
 * Error thrown when network request fails
 */
export class NetworkError extends MemobirdError {
  /**
   * Creates a new NetworkError
   * @param message - Error message
   * @param originalError - The original error that caused this failure
   */
  constructor(
    message: string,
    public originalError?: Error,
  ) {
    super(message, 'NETWORK_ERROR');
    this.name = 'NetworkError';
  }
}
