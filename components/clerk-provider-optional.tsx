import { ClerkProvider } from "@clerk/nextjs";
import { HAS_CLERK } from "@/lib/auth-config";

// Mount ClerkProvider only when keys exist. Without it, useUser() and the
// other Clerk hooks must not be called — the SiteHeader already gates
// AuthControls on HAS_CLERK so the app renders identically minus sign-in.

export function ClerkProviderOptional({ children }: { children: React.ReactNode }) {
  if (!HAS_CLERK) return <>{children}</>;
  return <ClerkProvider>{children}</ClerkProvider>;
}
