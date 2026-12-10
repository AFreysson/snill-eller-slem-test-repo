// Datoregning uten app og database.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { erJuleuke } from '../src/frister.js';

test('17. desember er i juleuka', () => {
  assert.equal(erJuleuke(new Date('2026-12-17T12:00:00+01:00')), true);
});

test('1. desember og 27. desember er ikke i juleuka', () => {
  assert.equal(erJuleuke(new Date('2026-12-01T12:00:00+01:00')), false);
  assert.equal(erJuleuke(new Date('2026-12-27T12:00:00+01:00')), false);
});
