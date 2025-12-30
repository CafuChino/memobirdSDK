import type { Got } from 'got';
import type {
  PrintRequest,
  PrintResponse,
  PrintFromUrlRequest,
  PrintFromHtmlRequest,
} from '../types/index.js';
import { APIError, NetworkError } from '../errors/index.js';
import { generateTimestamp, textToGBKBase64 } from '../utils/index.js';
import { API_SUCCESS_CODE } from '../constants.js';

/**
 * Sends print content to a Memobird device
 *
 * @param client - Got HTTP client instance
 * @param ak - Access Key
 * @param printcontent - Formatted print content (T:base64 or P:base64)
 * @param memobirdID - Device ID
 * @param userID - User ID from binding
 * @returns Promise resolving to print response
 * @throws {APIError} If API returns error response
 * @throws {NetworkError} If network request fails
 *
 * @example
 * ```typescript
 * const response = await printPaper(client, ak, 'T:SGVsbG8=', 'device-id', 123);
 * console.log('Print ID:', response.printcontentid);
 * ```
 */
export async function printPaper(
  client: Got,
  ak: string,
  printcontent: string,
  memobirdID: string,
  userID: number,
): Promise<PrintResponse> {
  try {
    const requestData: PrintRequest = {
      ak,
      timestamp: generateTimestamp(),
      printcontent,
      memobirdID,
      userID,
    };

    const response = await client.post<PrintResponse>('printpaper', {
      form: requestData,
    });

    const data = response.body;

    if (data.showapi_res_code !== API_SUCCESS_CODE) {
      throw new APIError(
        `Failed to print: ${data.showapi_res_error}`,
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
      `Network error while printing: ${error instanceof Error ? error.message : String(error)}`,
      error instanceof Error ? error : undefined,
    );
  }
}

/**
 * Prints content from a web URL
 *
 * Note: Works best with static or server-rendered pages. AJAX-rendered content may fail.
 * Images must use complete URLs, and CSS should be inline.
 *
 * @param client - Got HTTP client instance
 * @param ak - Access Key
 * @param printUrl - URL of the web page to print
 * @param memobirdID - Device ID
 * @param userID - User ID from binding
 * @returns Promise resolving to print response
 * @throws {APIError} If API returns error response
 * @throws {NetworkError} If network request fails
 *
 * @example
 * ```typescript
 * const response = await printFromUrl(
 *   client,
 *   ak,
 *   'https://example.com/page',
 *   'device-id',
 *   123
 * );
 * ```
 */
export async function printFromUrl(
  client: Got,
  ak: string,
  printUrl: string,
  memobirdID: string,
  userID: number,
): Promise<PrintResponse> {
  try {
    const requestData: PrintFromUrlRequest = {
      ak,
      timestamp: generateTimestamp(),
      printUrl,
      memobirdID,
      userID,
    };

    const response = await client.post<PrintResponse>('printpaperFromUrl', {
      form: requestData,
    });

    const data = response.body;

    if (data.showapi_res_code !== API_SUCCESS_CODE) {
      throw new APIError(
        `Failed to print from URL: ${data.showapi_res_error}`,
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
      `Network error while printing from URL: ${error instanceof Error ? error.message : String(error)}`,
      error instanceof Error ? error : undefined,
    );
  }
}

/**
 * Prints content from HTML source
 *
 * HTML must have inline CSS and complete image URLs.
 * The HTML is automatically converted to GBK Base64 and URL encoded.
 *
 * @param client - Got HTTP client instance
 * @param ak - Access Key
 * @param htmlSource - HTML source code
 * @param memobirdID - Device ID
 * @param userID - User ID from binding
 * @returns Promise resolving to print response
 * @throws {APIError} If API returns error response
 * @throws {NetworkError} If network request fails
 *
 * @example
 * ```typescript
 * const html = '<html><body><h1>Hello</h1></body></html>';
 * const response = await printFromHtml(client, ak, html, 'device-id', 123);
 * ```
 */
export async function printFromHtml(
  client: Got,
  ak: string,
  htmlSource: string,
  memobirdID: string,
  userID: number,
): Promise<PrintResponse> {
  try {
    // Convert HTML to GBK Base64, then URL encode
    const gbkBase64 = textToGBKBase64(htmlSource);
    const urlEncoded = encodeURIComponent(gbkBase64);

    const requestData: PrintFromHtmlRequest = {
      ak,
      timestamp: generateTimestamp(),
      printHtml: urlEncoded,
      memobirdID,
      userID,
    };

    const response = await client.post<PrintResponse>('printpaperFromHtml', {
      form: requestData,
    });

    const data = response.body;

    if (data.showapi_res_code !== API_SUCCESS_CODE) {
      throw new APIError(
        `Failed to print from HTML: ${data.showapi_res_error}`,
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
      `Network error while printing from HTML: ${error instanceof Error ? error.message : String(error)}`,
      error instanceof Error ? error : undefined,
    );
  }
}
