/**
 * Image printing examples for Memobird SDK
 *
 * Setup: Create a .env file with your credentials (see .env.example)
 */

import 'dotenv/config';
import { MemobirdClient, imageFileToBase64, stripDataUrlPrefix } from '../dist/index.js';

async function main() {
  const ak = process.env.MEMOBIRD_AK;
  const deviceId = process.env.MEMOBIRD_DEVICE_ID;
  const userId = parseInt(process.env.MEMOBIRD_USER_ID || '0', 10);

  if (!ak || !deviceId || !userId) {
    console.error('❌ Missing environment variables. See .env.example');
    process.exit(1);
  }

  const client = new MemobirdClient({ ak });

  try {
    // Example 1: Print image from file
    console.log('Example 1: Print image from file');
    const base64Image = await imageFileToBase64('./path/to/your/image.jpg');
    console.log('✓ Image loaded from file');

    // Convert to monochrome bitmap
    const converted = await client.convertImageToMonochrome(base64Image);
    console.log('✓ Image converted to monochrome');

    // Print the image
    await client.printImage(converted.result!, deviceId, userId);
    console.log('✓ Image printed\n');

    // Example 2: Print image from Base64 string (already have Base64)
    console.log('Example 2: Print from Base64 string');
    const yourBase64String = 'iVBORw0KGgoAAAANSUhEUg...'; // Your JPG/PNG Base64

    const converted2 = await client.convertImageToMonochrome(yourBase64String);
    await client.printImage(converted2.result!, deviceId, userId);
    console.log('✓ Printed\n');

    // Example 3: Handle data URL (strip prefix if present)
    console.log('Example 3: Handle data URL with prefix');
    const dataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUg...';
    const cleanBase64 = stripDataUrlPrefix(dataUrl);

    const converted3 = await client.convertImageToMonochrome(cleanBase64);
    await client.printImage(converted3.result!, deviceId, userId);
    console.log('✓ Printed\n');

    console.log('All image examples completed!');
  } catch (error) {
    console.error('Error:', error);
  }
}

// Note: For best results, images should be:
// - 384 pixels wide (Memobird paper width)
// - High contrast (black and white)
// - Simple designs work best on thermal printers

main();
