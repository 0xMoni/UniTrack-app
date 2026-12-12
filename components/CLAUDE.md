# components/ - UI Components

## Overview
17 React Native components. All use `useThemeContext()` for dark/light theming. No external UI libraries — custom components built with RN primitives + Ionicons.

## Component Architecture

### Screen-Level
- **LoginScreen** — Dual mode (`auth` for Firebase login, `erp` for ERP credentials). Funny loading messages rotate every 3s. Password visibility toggle.
- **DashboardScreen** — Main scrollable view. Composes all cards. Pull-to-refresh via `RefreshControl`. Premium gates blur non-paid features.

### Header
- **Header** — Logo + PRO/FREE badge + theme toggle (sun/moon) + kebab menu. One-time theme hint tooltip on first use (stored in AsyncStorage). Menu is a `Modal` with fade animation.

### Data Cards
- **StudentInfoCard** — Name, USN, last updated date, today's date
- **OverallStatsCard** — 2x2 grid: overall %, safe count, bunkable classes, must-attend. Next day projection row. Tappable cards filter subjects.
- **AttendanceCard** — Per-subject card with progress bar, bunk/attend counts, inline threshold slider (premium). Expandable/collapsible.
- **TodayCard** — Today/tomorrow/day-after tab switcher. Shows class verdicts (Can skip/Risky/Must attend). Fun Sunday messages.
- **WeekOverview** — 6-column day grid with colored status dots. Tap any day to expand and see subject names + attendance %.

### Premium Features
- **VacationPlanner** — Date range picker, holiday exclusion, impact table per subject, smart vacation window suggestions
- **TimetableSetup** — Floating modal (not full-screen). Manual day-by-day subject checkboxes OR image upload for Gemini AI OCR. Uses `expo-file-system/legacy`.
- **CalendarPicker** — Month navigation, date range selection, holiday toggle

### Modals
- **ThresholdModal** — Global threshold with preset pills (50-95%) and ±1/±5 buttons
- **UpgradeModal** — Bottom-sheet style. Benefits list + compact premium card + pinned pay button (always visible outside ScrollView). Error clears on reopen.

### Utility
- **StatusFilter** — Horizontal scroll chips: All/Safe/Critical/Low/No Data with counts
- **PremiumGate** — Wraps children with blur + "Upgrade" CTA for free users
- **ErrorToast** — Red toast at bottom of screen with auto-dismiss
- **LoadingScreen** — Centered spinner with logo

## Patterns

### Theming
Every component calls `const { dark, colors } = useThemeContext()` and applies colors inline. Status colors come from `utils.ts` helpers.

### Premium Gating
Two approaches:
1. `PremiumGate` wrapper — blurs entire section with CTA overlay
2. `isPremium` prop — component shows/hides features internally (e.g., AttendanceCard threshold slider)

### Adding a New Component
1. Create `components/NewComponent.tsx`
2. Import `useThemeContext` for theming
3. Use `StyleSheet.create()` at bottom of file
4. If premium-gated, accept `isPremium` + `onUpgradePress` props
5. Import and compose in `DashboardScreen.tsx`
