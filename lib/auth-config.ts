// Single source of truth for whether Clerk is configured.
// Auth is OPTIONAL — the app falls back to localStorage-only mode without it.
// NEXT_PUBLIC_* env vars are inlined at build time so this evaluates to a
// constant in client bundles.

export const HAS_CLERK = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
);
