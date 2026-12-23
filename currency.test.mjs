import test from 'node:test';
import assert from 'node:assert/strict';
import { formatINR, formatLakhsCrores, formatIndianFullWithCompact } from './src/utils/currency.ts';

test('Indian grouping and compact thresholds', () => {
  assert.equal(formatINR(2500000), '₹25,00,000');
  assert.equal(formatLakhsCrores(999), '₹999');
  assert.equal(formatLakhsCrores(1000), '₹1K');
  assert.equal(formatLakhsCrores(-100000), '₹-1 Lakhs');
  assert.equal(formatLakhsCrores(10000000), '₹1 Cr');
  assert.equal(formatIndianFullWithCompact(2500000), '₹25,00,000 (₹25 Lakhs)');
});
