// Datoregning uten app og database.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dagerTilNyttar } from '../src/frister.js';

test('nyttårsaften er 0 dager unna, og 24. desember er 7 dager unna', () => {
  assert.equal(dagerTilNyttar(new Date('2026-12-31T12:00:00+01:00')), 0);
  assert.equal(dagerTilNyttar(new Date('2026-12-24T12:00:00+01:00')), 7);
});
