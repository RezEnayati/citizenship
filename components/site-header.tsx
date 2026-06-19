"use client";

import Link from "next/link";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import { Flag } from "lucide-react";
import { useTestVersion } from "@/components/test-version-provider";
import { Badge } from "@/components/ui/badge";

const HAS_CLERK = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export function SiteHeader() {
  const { testVersion, ready } = useTestVersion();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-3xl items-center gap-3 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Flag className="h-5 w-5 text-red-600" aria-hidden />
          <span>Citizenship Study</span>
        </Link>

        <span className="ms-auto flex items-center gap-2">
          {ready && (
            <Link href="/settings" aria-label="Change test version">
              <Badge variant="outline" className="font-normal">
                {testVersion} test
              </Badge>
            </Link>
          )}
          {HAS_CLERK && <AuthControls />}
        </span>
      </div>
    </header>
  );
}

function AuthControls() {
  const { isLoaded, isSignedIn } = useUser();
  if (!isLoaded) return null;
  if (isSignedIn) return <UserButton />;
  return (
    <SignInButton mode="modal">
      <button
        type="button"
        className="text-sm font-medium underline-offset-4 hover:underline"
      >
        Sign in
      </button>
    </SignInButton>
  );
}
