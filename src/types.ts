export type TestStatus =
  | 'Not Tested Yet'
  | 'Working'
  | 'Not Working'
  | 'Partially Working'
  | 'Blocked';

export type Priority = 'Critical' | 'High' | 'Medium' | 'Low';

export type RecheckStatus =
  | 'Not Applicable'
  | 'Pending Recheck'
  | 'Fixed - Needs Retest'
  | 'Verified Fixed';

export type Language = 'en' | 'hi';

export const TESTER_NAMES = ['Deepak', 'Kajal', 'Sadhna', 'Shivangi', 'Suraj'] as const;
export type TesterName = (typeof TESTER_NAMES)[number];

export interface TestCase {
  id: string;
  section: string;
  feature: string;
  featureHi: string;
  steps: string;
  stepsHi: string;
  expectedResult: string;
  expectedResultHi: string;
  status: TestStatus;
  reason: string;
  priority: Priority;
  testedBy: string;
  testDate: string;
  recheckStatus: RecheckStatus;
  notes: string;
  lotName: string;
  screenshot?: string;
  updatedAt?: string;
}

export interface ActivityLog {
  id: string | number;
  testId: string;
  testerName: string;
  oldStatus?: string;
  newStatus: string;
  note?: string;
  createdAt: string;
}

export type QuickPreset =
  | 'all'
  | 'critical_untested'
  | 'bugs'
  | 'needs_recheck'
  | 'my_tests';

export type ViewMode = 'cards' | 'boss';

export type PlatformFilter = 'all' | 'web' | 'app';
