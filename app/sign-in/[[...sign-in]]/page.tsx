import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import { HAS_CLERK } from "@/lib/auth-config";
import { Card } from "@/components/ui/card";

export default function SignInPage() {
  if (!HAS_CLERK) {
    return (
      <main className="mx-auto w-full max-w-md flex-1 p-6 flex items-center justify-center">
        <Card className="p-6 space-y-3 text-center">
          <h1 className="text-xl font-semibold">Sign-in not configured</h1>
          <p className="text-sm text-muted-foreground">
            This deployment doesn't have Clerk environment variables set yet.
            All study features still work — your progress is saved locally on
            this device.
          </p>
          <Link
            href="/"
            className="inline-block underline underline-offset-4 text-sm"
          >
            Back to study
          </Link>
        </Card>
      </main>
    );
  }
  return (
    <main className="flex-1 flex items-center justify-center p-4">
      <SignIn />
    </main>
  );
}
