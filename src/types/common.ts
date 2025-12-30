/**
 * Content type for print operations
 */
export type ContentType = 'text' | 'image';

/**
 * Print status values
 */
export enum PrintStatus {
  /** Print completed successfully */
  PRINTED = 1,
  /** Print pending or failed */
  PENDING = 0,
}

/**
 * API success code
 */
export const API_SUCCESS_CODE = 1;

/**
 * Content item for mixed content printing
 */
export interface ContentItem {
  /** Type of content */
  type: ContentType;
  /** Content string (text or base64 image) */
  content: string;
}
