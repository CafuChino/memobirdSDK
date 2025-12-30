/**
 * Advanced usage examples for Memobird SDK
 *
 * Setup: Create a .env file with your credentials (see .env.example)
 */

import 'dotenv/config';
import {
  MemobirdClient,
  formatMixedContent,
  type ContentItem,
  APIError,
  NetworkError,
} from '../dist/index.js';

async function main() {
  const ak = process.env.MEMOBIRD_AK;
  const deviceId = process.env.MEMOBIRD_DEVICE_ID;
  const userId = parseInt(process.env.MEMOBIRD_USER_ID || '0', 10);

  if (!ak || !deviceId || !userId) {
    console.error('❌ Missing environment variables. See .env.example');
    process.exit(1);
  }

  // Example 1: Custom configuration with retry
  console.log('Example 1: Custom client configuration\n');
  const client = new MemobirdClient({
    ak,
    timeout: 60000, // 60 second timeout
    retry: {
      maxRetries: 5,
      initialDelay: 2000,
      backoffMultiplier: 2,
      maxDelay: 15000,
    },
  });

  try {
    // Example 2: Mixed content (text + images)
    console.log('Example 2: Print mixed content (text + images)');
    const mixedItems: ContentItem[] = [
      { type: 'text', content: '=== Daily Report ===' },
      { type: 'image', content: 'base64-monochrome-image-1' },
      { type: 'text', content: 'Temperature: 25°C' },
      { type: 'image', content: 'base64-monochrome-image-2' },
      { type: 'text', content: 'Status: Normal' },
    ];

    const mixedContent = formatMixedContent(mixedItems);
    // Note: You would need to use the low-level API for mixed content
    // as the client methods format content automatically
    console.log('Mixed content formatted:', mixedContent.substring(0, 50) + '...\n');

    // Example 3: Print from HTML
    console.log('Example 3: Print from HTML');
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial; padding: 10px; }
            h1 { color: black; }
            .item { margin: 5px 0; }
          </style>
        </head>
        <body>
          <h1>Shopping List</h1>
          <div class="item">✓ Milk</div>
          <div class="item">✓ Bread</div>
          <div class="item">✓ Eggs</div>
        </body>
      </html>
    `;

    await client.printFromHtml(html, deviceId, userId);
    console.log('✓ HTML printed\n');

    // Example 4: Print from URL
    console.log('Example 4: Print from URL');
    await client.printFromUrl('https://example.com/receipt', deviceId, userId);
    console.log('✓ URL printed\n');

    // Example 5: Error handling
    console.log('Example 5: Error handling');
    try {
      await client.printText('Test', 'invalid-device', userId);
    } catch (error) {
      if (error instanceof APIError) {
        console.error('API Error:', error.resError);
        console.error('  Code:', error.resCode);
      } else if (error instanceof NetworkError) {
        console.error('Network Error:', error.message);
        console.error('  Original:', error.originalError?.message);
      } else {
        console.error('Unknown Error:', error);
      }
    }
    console.log();

    // Example 6: Polling print status
    console.log('Example 6: Poll print status until complete');
    const printResult = await client.printText('Testing...', deviceId, userId);
    const printId = printResult.printcontentid!;

    let printed = false;
    let attempts = 0;
    const maxAttempts = 10;

    while (!printed && attempts < maxAttempts) {
      const status = await client.getPrintStatus(printId);

      if (status.printflag === 1) {
        console.log('✓ Print completed!');
        printed = true;
      } else {
        console.log(`  Waiting... (attempt ${attempts + 1}/${maxAttempts})`);
        attempts++;
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Wait 2 seconds
      }
    }

    if (!printed) {
      console.log('⚠ Print did not complete within timeout');
    }

    console.log('\nAll advanced examples completed!');
  } catch (error) {
    console.error('Error:', error);
  }
}

main();
