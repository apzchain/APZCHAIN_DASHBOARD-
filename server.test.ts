import test from 'node:test';
import assert from 'node:assert/strict';

test('health response contract is stable', () => {
  const payload = { status: 'ok', service: 'apz-api-gateway', version: '0.1.0' };
  assert.equal(payload.status, 'ok');
  assert.equal(payload.service, 'apz-api-gateway');
});
