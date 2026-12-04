/**
 * App configuration, sourced from environment variables.
 *
 * Expo inlines any `EXPO_PUBLIC_*` variable into the JS bundle at build time,
 * so everything here ends up readable inside the shipped app. These values are
 * all *publishable* client identifiers (Firebase web config, Razorpay key_id) —
 * never put a private key, service-account JSON or API secret in this file.
 *
 * Local development: copy `.env.example` to `.env` and fill it in.
 * EAS builds: set the same variables in eas.json `env` or as EAS project
 * environment variables.
 */

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env and fill in the values.`
    );
  }
  return value;
}

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://unitrack-web.vercel.app';

export const firebaseConfig = {
  apiKey: required('EXPO_PUBLIC_FIREBASE_API_KEY', process.env.EXPO_PUBLIC_FIREBASE_API_KEY),
  authDomain: required('EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN', process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN),
  projectId: required('EXPO_PUBLIC_FIREBASE_PROJECT_ID', process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID),
  storageBucket: required('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET', process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: required('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID', process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID),
  appId: required('EXPO_PUBLIC_FIREBASE_APP_ID', process.env.EXPO_PUBLIC_FIREBASE_APP_ID),
};

export const RAZORPAY_KEY_ID = required(
  'EXPO_PUBLIC_RAZORPAY_KEY_ID',
  process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID
);
