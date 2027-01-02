import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getTireTempColor, getSectorDeltaColor, getTireWearColor } from '../../client/src/utils/colorUtils.js';

console.log('--- RUNNING CLIENT SERVICES, UTILS & HOOKS TESTS ---');

// 1. Mock localStorage & fetch safely in Node before importing api.js
const storageMap = new Map();
globalThis.localStorage = {
  getItem: (k) => (storageMap.has(k) ? storageMap.get(k) : null),
  setItem: (k, v) => storageMap.set(k, String(v)),
  removeItem: (k) => storageMap.delete(k),
};

const apiMod = await import('../../client/src/services/api.js');
apiMod.setAuthToken('jwt-token-2027');
assert.equal(apiMod.getAuthToken(), 'jwt-token-2027');

const headersWithoutAdmin = apiMod.buildHeaders();
assert.equal(headersWithoutAdmin.Authorization, 'Bearer jwt-token-2027');
assert.equal(headersWithoutAdmin['x-admin-key'], undefined);

apiMod.clearAuthToken();
assert.equal(apiMod.getAuthToken(), null);

// parseJsonResponse 204 & error handling
const noContentResult = await apiMod.parseJsonResponse({ status: 204, ok: true, text: async () => '' });
assert.equal(noContentResult.success, true);

await assert.rejects(
  () => apiMod.parseJsonResponse({ status: 400, ok: false, text: async () => JSON.stringify({ message: 'Bad Input' }) }),
  /Bad Input/
);

// 2. colorUtils non-finite guards & tire wear helper
assert.equal(getTireTempColor(92), '#10b981');
assert.equal(getTireTempColor(Number.NaN), '#94a3b8');
assert.equal(getSectorDeltaColor(-0.18, false), '#10b981');
assert.equal(getSectorDeltaColor(Number.POSITIVE_INFINITY, false), '#94a3b8');
assert.equal(getTireWearColor(75), '#10b981');
assert.equal(getTireWearColor(20), '#ef4444');

// 3. Verify SSR & invalid-date guards in React hooks
const lsHookSrc = fs.readFileSync(path.resolve(process.cwd(), 'client/src/hooks/useLocalStorage.js'), 'utf8');
assert.match(lsHookSrc, /typeof window !== 'undefined'/);
assert.match(lsHookSrc, /window\.localStorage !== 'undefined'/);

const countdownHookSrc = fs.readFileSync(path.resolve(process.cwd(), 'client/src/hooks/useCountdown.js'), 'utf8');
assert.match(countdownHookSrc, /Number\.isFinite\(targetMs\)/);
assert.match(countdownHookSrc, /isValid/);

console.log('✓ Client services, colorUtils, and hooks tests passed.');
