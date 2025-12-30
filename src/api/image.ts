import type { Got } from 'got';
import type { ConvertImageRequest, ConvertImageResponse } from '../types/index.js';
import { APIError, NetworkError } from '../errors/index.js';
import { API_SUCCESS_CODE } from '../constants.js';

/**
 * Converts a JPG or PNG image to monochrome bitmap format for printing
 *
 * The Memobird API requires images to be in monochrome bitmap format.
 * This endpoint converts standard JPG/PNG images to the required format.
 *
 * @param client - Got HTTP client instance
 * @param ak - Access Key
 * @param imgBase64String - JPG or PNG image as Base64 string
 * @returns Promise resolving to converted image response
 * @throws {APIError} If API returns error response
 * @throws {NetworkError} If network request fails
 *
 * @example
 * ```typescript
 * const jpgBase64 = '...'; // Your JPG image
 * const response = await convertToMonochrome(client, ak, jpgBase64);
 * const monochromeBase64 = response.result;
 * // Now use monochromeBase64 for printing
 * ```
 */
export async function convertToMonochrome(
  client: Got,
  ak: string,
  imgBase64String: string,
): Promise<ConvertImageResponse> {
  try {
    const requestData: ConvertImageRequest = {
      ak,
      imgBase64String,
    };

    const response = await client.post<ConvertImageResponse>('getSignalBase64Pic', {
      form: requestData,
    });

    const data = response.body;

    if (data.showapi_res_code !== API_SUCCESS_CODE) {
      throw new APIError(
        `Failed to convert image: ${data.showapi_res_error}`,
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
      `Network error while converting image: ${error instanceof Error ? error.message : String(error)}`,
      error instanceof Error ? error : undefined,
    );
  }
}
