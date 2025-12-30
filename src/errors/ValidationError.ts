import { MemobirdError } from './MemobirdError.js';

/**
 * Error thrown when input validation fails
 */
export class ValidationError extends MemobirdError {
  /**
   * Creates a new ValidationError
   * @param message - Error message
   * @param field - The field that failed validation
   */
  constructor(
    message: string,
    public field?: string,
  ) {
    super(message, 'VALIDATION_ERROR');
    this.name = 'ValidationError';
  }
}
