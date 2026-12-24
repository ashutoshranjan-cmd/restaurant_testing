import { TestCase } from '../types';

const APP_IDS = new Set([
  'RST-102',
  'RST-133',
  'RST-134',
  'RST-205',
]);

export function getTestPlatform(tc: TestCase): 'web' | 'app' {
  if (
    tc.id.startsWith('PA-') ||
    tc.id.startsWith('CA-') ||
    tc.id.startsWith('DA-') ||
    tc.id.startsWith('E2E-') ||
    APP_IDS.has(tc.id)
  ) {
    return 'app';
  }
  return 'web';
}
