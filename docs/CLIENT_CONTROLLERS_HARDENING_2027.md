# Client Services, Hooks & Controller Hardening Guide (2027)

## Client API & Hook Fixes
- **`client/src/services/api.js`**: Fixed `setAuthToken` calling `localStorage.getItem` instead of `setItem`, added `clearAuthToken()`, guarded SSR/Node environments where `localStorage` is undefined, removed hardcoded `x-admin-key` defaults, and added HTTP `parseJsonResponse` status verification.
- **`client/src/utils/colorUtils.js`**: Guarded `Number.isFinite` across `getTireTempColor` and `getSectorDeltaColor` plus added `getTireWearColor(remainingPct)`.
- **`client/src/hooks/useLocalStorage.js` & `useCountdown.js`**: Added SSR `window.localStorage` guards and invalid `targetDate` protections (`isValid` flag) to avoid `NaN` countdown timers.

## Server Controller Validation & Math Resilience
- **`newsController.js` & `storyController.js`**: Null-safe query filters and shared `slugify()` slug creation with `400` responses for empty/missing titles.
- **`mediaController.js` & `teamController.js`**: Null-safe string normalization on filters and required-field validation on resource creation/update.
- **`newsletterController.js` & `contactController.js`**: Strict `validateEmail` checks, duplicate trimmed email handling, HTML sanitization, and strict status allowlisting (`unread`, `read`, `replied`, `archived`) preventing mass-assignment overwrites.
- **`driverController.js`, `ecosystemController.js`, & `server/utils/mathHelpers.js`**: Safe `404`/`400` driver updates, `Array.isArray` repository list checks, and finite sample filtering / bound normalization.
