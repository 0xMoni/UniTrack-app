# lib/ - Core Logic & Services

## Overview
All business logic, API communication, Firebase integration, and utility functions. No UI code — pure TypeScript modules.

## Key Files

### `api.ts` — API Communication
- `fetchAttendanceFromApi()` — POST to `/api/fetch` with ERP creds, 25s timeout
- `parseTimetableFromApi()` — POST image base64 to `/api/parse-timetable`, 60s timeout
- `createPaymentOrder()` / `verifyPayment()` — Razorpay payment flow
- All functions return `{ success/ok, data/error }` patterns — never throw

### `crypto.ts` — ERP Credential Encryption
- AES-256-GCM via Web Crypto API (react-native-quick-crypto on native)
- PBKDF2 key derivation (100k iterations) from Firebase UID
- `encryptCredentials()` / `decryptCredentials()` — returns `{ salt, iv, ciphertext }` base64 encoded
- Uses `base-64` package for base64 encoding (not native btoa)

### `firestore.ts` — Firestore Operations
- `loadUserData()` / `saveUserData()` — single document CRUD on `users/{uid}`
- `saveErpCredentials()` / `loadErpCredentials()` — encrypt/decrypt wrapper
- `savePayment()` — uses `arrayUnion` for payment records
- `incrementRefreshCount()` — lazy monthly reset logic
- `subscribeToUserData()` — real-time listener (used on web, not mobile currently)

### `utils.ts` — Attendance Math
- `calculateStatus()` — safe (≥threshold+5%), critical (≥threshold), low (<threshold), no_data
- `calculateClassesToBunk()` — `floor((attended * 100) / threshold - total)`
- `calculateClassesToAttend()` — `ceil((total * threshold - attended * 100) / (100 - threshold))`
- Color helpers: `getStatusHexColor()`, `getStatusBgRgba()`, `getStatusBorderColor()`
- `getEffectiveThreshold()` — per-subject threshold with global fallback

### `vacationPlanner.ts` — Leave Impact Calculator
- `getVacationDays()` — generates day list with Sunday/holiday exclusion
- `calculateVacationImpact()` — projects attendance drop per subject
- `findBestVacationWindows()` — scans upcoming weeks for optimal leave windows
- Adjusts baseline by assuming student attends all classes before vacation

### `usePremium.ts` — Premium Status Hook
- Computes `isPremium`, `isTrialActive`, `isPaidPremium`, `canRefresh`
- Free: 3 refreshes/month, Premium: unlimited
- Auto-schedules re-evaluation timer when premium/trial expires

### `useAuth.ts` — Firebase Auth Hook
- `login()`, `signUp()`, `logout()`
- 7-day trial set on signup via `saveUserData({ trialEndsAt })`

### `useTheme.ts` — Theme Persistence
- Reads system scheme, persists override to AsyncStorage
- Returns `{ dark, toggle, loaded }`

## Adding New API Endpoints
1. Add function in `api.ts` following the abort controller + timeout pattern
2. Add types in `types.ts` if new data shapes
3. Call from component or App.tsx
