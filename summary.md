# Codebase Health Summary

This review focuses on bugs, security risks, and maintainability issues found in the current code.

## Critical Issues

1. Hardcoded secrets in source code (credential leakage risk).
- `backend/db.js:25` has a live MongoDB URI with username/password.
- `backend/Routes/Auth.js:10` and `backend/middleware/fetchdetails.js:2` hardcode JWT secret.
- `backend/Routes/Auth.js:115` hardcodes OpenCage API key.
- Impact: Anyone with repo access can use production-like credentials and forge tokens.

2. Order APIs are unauthenticated and trust user email from request body (IDOR risk).
- `backend/Routes/Auth.js:150` (`/orderData`) and `backend/Routes/Auth.js:188` (`/myOrderData`) do not use auth middleware.
- `backend/Routes/Auth.js:156` and `backend/Routes/Auth.js:191` query by client-provided email directly.
- Impact: A user can create/read orders for any other email.

3. Login flow calls endpoints that do not exist in backend.
- Frontend calls:
  - `src/screens/Login.js:30` -> `/api/auth/userdetails` (backend has `/api/auth/getuser`)
  - `src/screens/Login.js:42` -> `/api/foodData` (backend has `/api/auth/foodData`)
  - `src/screens/Login.js:53` -> `/api/orders` (backend has `/api/auth/myOrderData`)
- Impact: Post-login data fetch fails every time; errors are hidden in `catch`.

4. `MyOrder` screen render condition is broken.
- `src/screens/MyOrder.js:7` initializes `orderData` as object.
- `src/screens/MyOrder.js:48` checks `orderData.length > 0`, but object has no `length`.
- Impact: Orders UI may remain blank even when data exists.

## High Severity Issues

1. Auth middleware does not return after `401`.
- `backend/middleware/fetchdetails.js:6-9` sends response but continues execution.
- Impact: Can trigger duplicate response attempts and unstable behavior.

2. CORS configuration is incomplete for token-based APIs.
- `backend/index.js:15-17` allows only `Origin, X-Requested-With, Content-Type, Accept`.
- Missing `auth-token` in allowed headers and no explicit method/options handling.
- Impact: Browser preflight failures on protected routes.

3. Cart quantity update can produce incorrect values.
- `src/components/ContextReducer.js:22` does `parseInt(action.qty) + food.qty`.
- If `food.qty` is string, result can concatenate instead of numeric add.
- Impact: Wrong quantity and billing totals.

## Medium Severity Issues

1. Sensitive request data is logged in backend.
- `backend/Routes/Auth.js:52-53` logs signup payload.
- `backend/Routes/Auth.js:113`, `backend/Routes/Auth.js:118`, `backend/Routes/Auth.js:122` log geolocation/API response.
- Impact: PII exposure in logs.

2. Frontend writes to `localStorage` on every navbar render.
- `src/components/Navbar.js:13` sets `temp=first` unconditionally.
- Impact: unnecessary side effects and noisy storage writes.

3. Duplicate Bootstrap imports add unnecessary bloat.
- `src/App.js:3-4` imports bootstrap bundle and minified bundle.
- `public/index.html:27` and `public/index.html:31` include same Bootstrap CSS twice.
- Impact: duplicate asset loading and inconsistent source of truth.

4. Backend package scripts are incomplete.
- `backend/package.json:6-8` only has placeholder `test`.
- Impact: no standard `start`/`dev` workflow; onboarding friction.

## Low Severity / Cleanup

1. Deprecated routing prop usage.
- `src/App.js:25-28` uses `exact` props (not needed in modern React Router).

2. Excessive debug logging across frontend components.
- Example: `src/screens/Home.js:36-37`, `src/screens/Home.js:155`, `src/screens/Cart.js:45`.

3. No `.env` baseline usage even though `dotenv` is installed.
- `backend/package.json:15` includes `dotenv`, but secrets are still hardcoded.

## Suggested Fix Order

1. Move all secrets to `.env`, rotate exposed credentials, and block secret commits.
2. Protect `/orderData` and `/myOrderData` with JWT middleware and derive email from token, not body.
3. Fix frontend endpoint mismatches in `Login.js`.
4. Fix `MyOrder` state shape/render condition.
5. Fix middleware early return + CORS headers.
6. Fix cart quantity math type handling.
7. Remove duplicate imports/logging and add backend scripts.
