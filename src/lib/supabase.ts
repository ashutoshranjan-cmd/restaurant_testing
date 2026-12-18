import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { INITIAL_TEST_CASES } from '../data/testCases';
import { ActivityLog, Priority, RecheckStatus, TestCase, TestStatus } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('your-supabase-anon-key') &&
    !supabaseAnonKey.includes('paste-your-full-publishable-key-here')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

interface DbTestCaseRow {
  id: string;
  section: string;
  feature: string;
  steps: string;
  expected_result: string;
  status: string;
  reason: string;
  priority: string;
  tested_by: string;
  test_date: string;
  recheck_status: string;
  notes: string;
  lot_name: string;
  screenshot?: string;
  updated_at?: string;
}

const hiLookup = new Map(
  INITIAL_TEST_CASES.map((tc) => [
    tc.id,
    {
      featureHi: tc.featureHi,
      stepsHi: tc.stepsHi,
      expectedResultHi: tc.expectedResultHi,
    },
  ])
);

export function mapRowToTestCase(row: DbTestCaseRow): TestCase {
  const hi = hiLookup.get(row.id);
  return {
    id: row.id,
    section: row.section,
    feature: row.feature,
    featureHi: hi?.featureHi ?? row.feature,
    steps: row.steps,
    stepsHi: hi?.stepsHi ?? row.steps,
    expectedResult: row.expected_result,
    expectedResultHi: hi?.expectedResultHi ?? row.expected_result,
    status: (row.status as TestStatus) || 'Not Tested Yet',
    reason: row.reason ?? '',
    priority: (row.priority as Priority) || 'Medium',
    testedBy: row.tested_by ?? '',
    testDate: row.test_date ?? '',
    recheckStatus: (row.recheck_status as RecheckStatus) || 'Not Applicable',
    notes: row.notes ?? '',
    lotName: row.lot_name ?? '',
    screenshot: row.screenshot ?? '',
    updatedAt: row.updated_at,
  };
}

export function mapTestCaseToRow(tc: TestCase): DbTestCaseRow {
  return {
    id: tc.id,
    section: tc.section,
    feature: tc.feature,
    steps: tc.steps,
    expected_result: tc.expectedResult,
    status: tc.status,
    reason: tc.reason,
    priority: tc.priority,
    tested_by: tc.testedBy,
    test_date: tc.testDate,
    recheck_status: tc.recheckStatus,
    notes: tc.notes,
    lot_name: tc.lotName,
    screenshot: tc.screenshot ?? '',
    updated_at: new Date().toISOString(),
  };
}

export async function fetchOrSeedCloudTestCases(): Promise<TestCase[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('qa_test_cases')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('Supabase fetch error:', error);
    return null;
  }

  if (!data || data.length === 0) {
    const rows = INITIAL_TEST_CASES.map(mapTestCaseToRow);
    const { error: seedError } = await supabase
      .from('qa_test_cases')
      .upsert(rows, { onConflict: 'id' });
    if (seedError) {
      console.error('Supabase seed error:', seedError);
      return null;
    }
    return INITIAL_TEST_CASES;
  }

  const existingIds = new Set((data as DbTestCaseRow[]).map((r) => r.id));
  const missingCases = INITIAL_TEST_CASES.filter((tc) => !existingIds.has(tc.id));

  if (missingCases.length > 0) {
    const { error: missingError } = await supabase
      .from('qa_test_cases')
      .upsert(missingCases.map(mapTestCaseToRow), { onConflict: 'id' });
    if (missingError) {
      console.error('Supabase missing seed error:', missingError);
    } else {
      const merged = [
        ...(data as DbTestCaseRow[]).map(mapRowToTestCase),
        ...missingCases,
      ].sort((a, b) => a.id.localeCompare(b.id));
      return merged;
    }
  }

  return (data as DbTestCaseRow[]).map(mapRowToTestCase);
}

export async function upsertCloudTestCase(tc: TestCase): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('qa_test_cases')
    .upsert(mapTestCaseToRow(tc), { onConflict: 'id' });
  if (error) {
    console.error('Supabase upsert error:', error);
    return false;
  }
  return true;
}

export async function bulkUpsertCloudTestCases(tcs: TestCase[]): Promise<boolean> {
  if (!supabase || tcs.length === 0) return false;
  const { error } = await supabase
    .from('qa_test_cases')
    .upsert(tcs.map(mapTestCaseToRow), { onConflict: 'id' });
  if (error) {
    console.error('Supabase bulk upsert error:', error);
    return false;
  }
  return true;
}

export async function logCloudActivity(entry: {
  testId: string;
  testerName: string;
  oldStatus?: string;
  newStatus: string;
  note?: string;
}): Promise<void> {
  if (!supabase) return;
  await supabase.from('qa_activity_logs').insert({
    test_id: entry.testId,
    tester_name: entry.testerName || 'Anonymous Tester',
    old_status: entry.oldStatus ?? '',
    new_status: entry.newStatus,
    note: entry.note ?? '',
  });
}

export async function fetchCloudActivity(): Promise<ActivityLog[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('qa_activity_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(30);
  if (error || !data) return [];
  return data.map((row) => ({
    id: row.id,
    testId: row.test_id,
    testerName: row.tester_name,
    oldStatus: row.old_status,
    newStatus: row.new_status,
    note: row.note,
    createdAt: row.created_at,
  }));
}

