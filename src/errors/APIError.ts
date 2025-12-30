import { MemobirdError } from './MemobirdError.js';

/**
 * Error thrown when API returns a non-success response (showapi_res_code !== 1)
 */
export class APIError extends MemobirdError {
  /**
   * Creates a new APIError
   * @param message - Error message
   * @param resCode - The showapi_res_code from API response
   * @param resError - The showapi_res_error from API response
   */
  constructor(
    message: string,
    public resCode: number,
    public resError: string,
  ) {
    super(message, 'API_ERROR');
    this.name = 'APIError';
  }
}
