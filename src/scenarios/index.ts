import { LIQUIDITY_SWEEP } from './liquiditySweep';
import { TRUE_BREAKOUT } from './trueBreakout';
import { RANGE_TRAP } from './rangeTrap';
import type { Scenario } from '@/types';

export const SCENARIOS: Scenario[] = [LIQUIDITY_SWEEP, TRUE_BREAKOUT, RANGE_TRAP];
