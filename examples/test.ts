/**
 * Test function to print a debug slip with system information
 *
 * Setup: Create a .env file with your credentials (see .env.example)
 */

import 'dotenv/config';
import { MemobirdClient } from '../dist/index.js';
import { networkInterfaces, hostname, platform, arch } from 'node:os';

/**
 * Get network information summary
 */
function getNetworkInfo(): string {
  const nets = networkInterfaces();
  const info: string[] = [];

  for (const name of Object.keys(nets)) {
    const addresses = nets[name];
    if (!addresses) continue;

    for (const net of addresses) {
      // Skip internal and non-IPv4 addresses
      if (net.family === 'IPv4' && !net.internal) {
        info.push(`${name}: ${net.address}`);
      }
    }
  }

  return info.length > 0 ? info.join(', ') : 'No network';
}

/**
 * Test function to print a debug slip
 */
async function testPrint() {
  console.log('🧪 Memobird SDK Test\n');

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
  const client = new MemobirdClient({
    ak,
    timeout: 30000,
    retry: {
      maxRetries: 3,
      initialDelay: 1000,
    },
  });

  // Collect system information
  const timestamp = new Date().toISOString();
  const localTime = new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' });
  const networkInfo = getNetworkInfo();
  const systemInfo = `${platform()}-${arch()}`;

  console.log('📊 Collecting debug information...');
  console.log(`  Time: ${localTime}`);
  console.log(`  Network: ${networkInfo}`);
  console.log(`  System: ${systemInfo}`);
  console.log(`  Device ID: ${deviceId}`);
  console.log(`  User ID: ${userId}`);

  let bindSuccess = false;
  let bindError = '';
  let bindUserId: number | undefined;
  let printSuccess = false;
  let printError = '';
  let printId: number | undefined;

  try {
    // Step 1: Bind user to device
    console.log('\n🔗 Testing user binding...');
    const bindResult = await client.bindUser(deviceId, userId);
    bindSuccess = true;
    bindUserId = bindResult.showapi_userid;
    console.log(`✅ Binding successful! User ID: ${bindUserId}`);
  } catch (error) {
    bindSuccess = false;
    bindError = error instanceof Error ? error.message : String(error);
    console.error(`❌ Binding failed: ${bindError}`);
  }

  // Step 2: Print debug slip
  if (bindSuccess && bindUserId) {
    try {
      console.log('\n🖨️  Printing debug slip...');

      const debugContent = `
================================
    MEMOBIRD SDK TEST
================================

Test Time:
${localTime}

System Information:
- Hostname: ${hostname()}
- Platform: ${systemInfo}
- Node.js: ${process.version}

Network Status:
${networkInfo}

Configuration:
- Device ID: ${deviceId}
- User ID: ${userId}
- Bind User ID: ${bindUserId}

Print width:
- 32 characters per line
${'='.repeat(32)}
- 16 chinese characters per line
${'咕'.repeat(16)}

API Status:
- Binding: SUCCESS
- Print: TESTING...

================================
Timestamp: ${timestamp}
================================
`.trim();

      const printResult = await client.printText(debugContent, deviceId, bindUserId);
      printSuccess = true;
      printId = printResult.printcontentid;

      console.log(`✅ Print successful!`);
      console.log(`  Print ID: ${printId}`);
      console.log(`  Smart GUID: ${printResult.smartGuid}`);

      // Step 3: Check print status
      console.log('\n📋 Checking print status...');
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Wait 2 seconds

      const status = await client.getPrintStatus(printId!);
      const statusText = status.printflag === 1 ? '✅ PRINTED' : '⏳ PENDING';
      console.log(`  Status: ${statusText}`);
    } catch (error) {
      printSuccess = false;
      printError = error instanceof Error ? error.message : String(error);
      console.error(`❌ Print failed: ${printError}`);
    }
  }

  // Summary
  console.log('\n' + '='.repeat(50));
  console.log('📝 TEST SUMMARY');
  console.log('='.repeat(50));
  console.log(`Binding:  ${bindSuccess ? '✅ SUCCESS' : '❌ FAILED'}`);
  if (bindSuccess) {
    console.log(`  User ID: ${bindUserId}`);
  } else {
    console.log(`  Error: ${bindError}`);
  }

  console.log(`\nPrinting: ${printSuccess ? '✅ SUCCESS' : '❌ FAILED'}`);
  if (printSuccess) {
    console.log(`  Print ID: ${printId}`);
  } else if (printError) {
    console.log(`  Error: ${printError}`);
  }

  console.log('\n' + '='.repeat(50));

  if (bindSuccess && printSuccess) {
    console.log('\n🎉 Test completed successfully!');
    console.log('Check your Memobird device for the printed debug slip.');
  } else {
    console.log('\n⚠️  Test completed with errors.');
    console.log('Please check the error messages above.');
    process.exit(1);
  }
}

// Run the test
testPrint().catch((error) => {
  console.error('\n💥 Unexpected error:', error);
  process.exit(1);
});
