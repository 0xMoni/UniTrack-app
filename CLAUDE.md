# CLAUDE.md

## Project Overview

UniTrack Mobile — React Native (Expo SDK 54) attendance tracker app. Scrapes college ERP portals for attendance data, calculates bunk/attend advice, and offers premium features via Razorpay payments. Uses Firebase Auth + Firestore for backend.

- **Platform:** Android (APK via EAS Build)
- **Language:** TypeScript 5.9, React 19, React Native 0.81
- **Backend:** Firebase Auth, Cloud Firestore, Vercel serverless (unitrack-web)
- **Payments:** Razorpay (Rs 19/month premium)
- **Owner:** 0xMoni

## Project Structure

```
App.tsx                    # Root orchestrator — state management, auth flow, data sync
index.ts                   # Entry point
lib/
  api.ts                   # API calls (fetch attendance, parse timetable, payments)
  config.ts                # Firebase config, API URL, Razorpay key
  crypto.ts                # AES-256-GCM encryption for ERP credentials
  firebase.ts              # Firebase app/auth/firestore singletons
  firestore.ts             # Firestore CRUD (user data, credentials, payments)
  types.ts                 # Core interfaces (Subject, AttendanceData, Timetable)
  useAuth.ts               # Firebase auth hook (login/signup/logout)
  usePremium.ts            # Premium status logic (trial, paid, refresh limits)
  useTheme.ts              # Dark/light theme persistence via AsyncStorage
  utils.ts                 # Status calc, bunk/attend math, color helpers
  vacationPlanner.ts       # Vacation impact calculator
  razorpay.ts              # Platform resolver
  razorpay.native.ts       # Native Razorpay checkout
  razorpay.web.ts          # Web Razorpay checkout
components/
  LoginScreen.tsx           # Dual-mode: Firebase auth + ERP login
  DashboardScreen.tsx       # Main view with all cards
  Header.tsx                # Top bar with theme toggle + dropdown menu
  AttendanceCard.tsx        # Per-subject card with inline threshold editing
  OverallStatsCard.tsx      # Aggregate stats grid
  StudentInfoCard.tsx       # Name/USN/date header
  TodayCard.tsx             # Today/tomorrow class skip verdicts
  WeekOverview.tsx          # Weekly grid with tap-to-expand day details
  VacationPlanner.tsx       # Date range impact calculator
  TimetableSetup.tsx        # Manual + OCR timetable entry (floating modal)
  CalendarPicker.tsx        # Date range selector
  ThresholdModal.tsx        # Global threshold setter
  UpgradeModal.tsx          # Premium purchase (bottom-sheet, pinned pay button)
  StatusFilter.tsx          # Filter chips (all/safe/critical/low)
  PremiumGate.tsx           # Blur overlay for free users
  ErrorToast.tsx            # Error notification
  LoadingScreen.tsx         # Splash spinner
contexts/
  ThemeContext.tsx           # Theme provider (light/dark colors)
```

## Key Architecture Patterns

### State Management
All state lives in `App.tsx` (AppContent component). No Redux/Zustand — uses `useState` + `useCallback` + `useRef`. Data flows down via props. Firestore sync uses skip-initial-load guards (`attendanceLoaded.current` refs) to avoid writing back data that was just loaded.

### Authentication Flow
1. Firebase email/password auth → 7-day free trial on signup
2. ERP credentials entered → encrypted client-side (AES-GCM with UID as key) → stored in Firestore
3. Auto-refresh if data >2 hours old using saved encrypted credentials

### Premium Model
- Free: dashboard, global threshold, 3 refreshes/month
- Premium (Rs 19/month): per-subject thresholds, timetable, today's classes, vacation planner, unlimited refreshes
- Payment: Razorpay → server verifies HMAC → server writes premiumUntil to Firestore
- Premium status cached in AsyncStorage as fallback

### Firestore Schema
Collection `users/{uid}`:
- `attendance`, `threshold`, `subjectThresholds`, `timetable`
- `erpUrl`, `erpCredentials` (encrypted)
- `premiumUntil`, `trialEndsAt`, `refreshCount`, `refreshCountResetMonth`
- `payments[]`, `lastSynced`

## Development Environment

Before starting Expo dev servers, kill existing processes on port 8081:
```bash
lsof -ti:8081 | xargs kill -9 2>/dev/null
```

Start on Android emulator:
```bash
npx expo start --android --localhost
```

Use `--clear` flag to wipe Metro cache if you see stale bundle errors.

## Build & Deployment

```bash
eas whoami                                    # Verify auth (monii07)
eas build --profile preview --platform android --non-interactive  # APK build
```

Web backend at `/Users/moni/Downloads/workk/unitrack-web` deploys to Vercel:
```bash
cd ../unitrack-web && npx vercel --prod
```

## Important Notes

- `expo-file-system/legacy` import required for SDK 54 (not `expo-file-system`)
- Razorpay checkout uses platform-specific files: `razorpay.native.ts` / `razorpay.web.ts`
- Admin page at `unitrack-web.vercel.app/admin` (password: `unitrack-admin-0xmoni`)
- Firebase Admin SDK uses `FIREBASE_SERVICE_ACCOUNT` env var (full JSON) on Vercel
- verify-payment API writes premiumUntil server-side to prevent lost payments

## Communication Style

Keep plans concise (bullet points). Don't over-discuss — iterate instead. The user prefers terse responses with no trailing summaries.
