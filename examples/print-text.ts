/**
 * Text printing examples for Memobird SDK
 *
 * Setup: Create a .env file with your credentials (see .env.example)
 */

import 'dotenv/config';
import { MemobirdClient } from '../dist/index.js';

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
    // Example 1: Print simple English text
    console.log('Example 1: Simple English text');
    await client.printText('Hello World!', deviceId, userId);
    console.log('✓ Printed\n');

    // Example 2: Print Chinese text
    console.log('Example 2: Chinese text');
    await client.printText('你好，世界！', deviceId, userId);
    console.log('✓ Printed\n');

    // Example 3: Print mixed language text
    console.log('Example 3: Mixed language');
    await client.printText('Welcome 欢迎 मूल्यांकन', deviceId, userId);
    console.log('✓ Printed\n');

    // Example 4: Print multiline text
    console.log('Example 4: Multiline text');
    const multilineText = `购物清单：
- 牛奶
- 面包
- 鸡蛋
- 水果

Shopping List:
- Milk
- Bread
- Eggs
- Fruit`;
    await client.printText(multilineText, deviceId, userId);
    console.log('✓ Printed\n');

    // Example 5: Print formatted text
    console.log('Example 5: Formatted text with special characters');
    await client.printText('★☆★ Special Sale! ★☆★\n50% OFF TODAY ONLY', deviceId, userId);
    console.log('✓ Printed\n');

    console.log('All text examples completed!');
  } catch (error) {
    console.error('Error:', error);
  }
}

main();
