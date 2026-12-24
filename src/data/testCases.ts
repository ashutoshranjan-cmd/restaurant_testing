import { TEST_CASES_PART_1 } from './testCasesPart1';
import { TEST_CASES_PART_2 } from './testCasesPart2';
import { TEST_CASES_PART_3 } from './testCasesPart3';
import { TEST_CASES_PART_4 } from './testCasesPart4';
import { TEST_CASES_PART_5 } from './testCasesPart5';
import { TEST_CASES_APP_PARTNER } from './testCasesAppPartner';
import { TEST_CASES_APP_CUSTOMER } from './testCasesAppCustomer';
import { TEST_CASES_APP_DELIVERY_AND_E2E } from './testCasesAppDelivery';
import { TestCase } from '../types';

export const INITIAL_TEST_CASES: TestCase[] = [
  ...TEST_CASES_PART_1,
  ...TEST_CASES_PART_2,
  ...TEST_CASES_PART_3,
  ...TEST_CASES_PART_4,
  ...TEST_CASES_PART_5,
  ...TEST_CASES_APP_PARTNER,
  ...TEST_CASES_APP_CUSTOMER,
  ...TEST_CASES_APP_DELIVERY_AND_E2E,
];
