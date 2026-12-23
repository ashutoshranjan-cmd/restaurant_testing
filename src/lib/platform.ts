import { TestCase } from '../types';

const APP_IDS = new Set([
  'RST-102',
  'RST-133',
  'RST-134',
  'RST-205',
]);

export function getTestPlatform(tc: TestCase): 'web' | 'app' {
  return APP_IDS.has(tc.id) ? 'app' : 'web';
}
