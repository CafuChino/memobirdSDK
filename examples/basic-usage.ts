/**
 * Basic usage example for Memobird SDK
 *
 * Setup:
 * 1. Copy .env.example to .env
 * 2. Fill in your MEMOBIRD_AK, MEMOBIRD_DEVICE_ID, and MEMOBIRD_USER_ID
 * 3. Run: node examples/basic-usage.js
 */

import 'dotenv/config';
import { MemobirdClient } from '../dist/index.js';

async function main() {
  // Load configuration from environment variables
  const ak = process.env.MEMOBIRD_AK;
  const deviceId = process.env.MEMOBIRD_DEVICE_ID;
  const userId = process.env.MEMOBIRD_USER_ID;

  // Validate required environment variables
  if (!ak || !deviceId || !userId) {
    console.error('❌ Missing required environment variables!');
    console.error('Please create a .env file with:');
    console.error('  MEMOBIRD_AK=your-access-key');
    console.error('  MEMOBIRD_DEVICE_ID=your-device-id');
    console.error('  MEMOBIRD_USER_ID=your-user-id');
    console.error('\nSee .env.example for a template.');
    process.exit(1);
  }

  // Initialize the client
  const client = new MemobirdClient({ ak });

  try {
    // Step 1: Bind user to device
    console.log('Binding user to device...');
    const bindResult = await client.bindUser(deviceId, userId);
    console.log('✓ User bound successfully');
    console.log('  User ID:', bindResult.showapi_userid);

    // Save this user ID for future use
    const memobirdUserId = bindResult.showapi_userid!;

    // Step 2: Print simple text
    console.log('\nPrinting text...');
    const printResult = await client.printText('Hello, Memobird! 你好，咕咕机！', deviceId, memobirdUserId);
    console.log('✓ Print sent successfully');
    console.log('  Print ID:', printResult.printcontentid);

    // Step 3: Check print status
    console.log('\nChecking print status...');
    const status = await client.getPrintStatus(printResult.printcontentid!);
    console.log('✓ Status retrieved');
    console.log('  Print flag:', status.printflag === 1 ? 'Printed' : 'Pending');
  } catch (error) {
    console.error('Error:', error);
  }
}

main();
