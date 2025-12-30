import type { Got } from 'got';
import type { BindUserRequest, BindUserResponse } from '../types/index.js';
import { APIError, NetworkError } from '../errors/index.js';
import { generateTimestamp } from '../utils/index.js';
import { API_SUCCESS_CODE } from '../constants.js';

/**
 * Binds a user identifier to a Memobird device
 *
 * This creates an association between your user ID and a physical device,
 * enabling you to send print jobs to that device.
 *
 * @param client - Got HTTP client instance
 * @param ak - Access Key from open.memobird.cn
 * @param memobirdID - Device ID (obtain by double-clicking the device to print it)
 * @param useridentifying - Your unique user identifier
 * @returns Promise resolving to binding response with user ID
 * @throws {APIError} If API returns error response
 * @throws {NetworkError} If network request fails
 *
 * @example
 * ```typescript
 * const response = await bindUser(client, 'your-ak', 'device-id', 'user-123');
 * console.log('User ID:', response.showapi_userid);
 * ```
 */
export async function bindUser(
  client: Got,
  ak: string,
  memobirdID: string,
  useridentifying: string,
): Promise<BindUserResponse> {
  try {
    const requestData: BindUserRequest = {
      ak,
      timestamp: generateTimestamp(),
      memobirdID,
      useridentifying,
    };

    const response = await client.post<BindUserResponse>('setuserbind', {
      form: requestData,
    });

    const data = response.body;

    // Check if API returned success
    if (data.showapi_res_code !== API_SUCCESS_CODE) {
      throw new APIError(
        `Failed to bind user: ${data.showapi_res_error}`,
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
      `Network error while binding user: ${error instanceof Error ? error.message : String(error)}`,
      error instanceof Error ? error : undefined,
    );
  }
}
