import type { Got } from 'got';
import type { PrintStatusRequest, PrintStatusResponse } from '../types/index.js';
import { APIError, NetworkError } from '../errors/index.js';
import { generateTimestamp } from '../utils/index.js';
import { API_SUCCESS_CODE } from '../constants.js';

/**
 * Gets the print status of a submitted print job
 *
 * @param client - Got HTTP client instance
 * @param ak - Access Key
 * @param printcontentid - Print content ID from print response
 * @returns Promise resolving to print status response
 * @throws {APIError} If API returns error response
 * @throws {NetworkError} If network request fails
 *
 * @example
 * ```typescript
 * const status = await getPrintStatus(client, ak, '12345');
 * if (status.printflag === 1) {
 *   console.log('Print completed');
 * } else {
 *   console.log('Print pending or failed');
 * }
 * ```
 */
export async function getPrintStatus(
  client: Got,
  ak: string,
  printcontentid: string,
): Promise<PrintStatusResponse> {
  try {
    const requestData: PrintStatusRequest = {
      ak,
      timestamp: generateTimestamp(),
      printcontentid,
    };

    const response = await client.post<PrintStatusResponse>('getprintstatus', {
      form: requestData,
    });

    const data = response.body;

    if (data.showapi_res_code !== API_SUCCESS_CODE) {
      throw new APIError(
        `Failed to get print status: ${data.showapi_res_error}`,
        data.showapi_res_code,
        data.showapi_res_error,
      );
    }

    return data;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new NetworkError(
      `Network error while getting print status: ${error instanceof Error ? error.message : String(error)}`,
      error instanceof Error ? error : undefined,
    );
  }
}
