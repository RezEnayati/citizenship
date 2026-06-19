import { NextResponse, type NextRequest } from "next/server";
import { clerkMiddleware } from "@clerk/nextjs/server";
import { HAS_CLERK } from "@/lib/auth-config";

// Auth is OPTIONAL. When Clerk keys are absent (e.g. fresh Vercel deploy
// before env vars are wired up), the app must still serve every route —
// progress falls back to localStorage. We only mount Clerk's middleware
// when both publishable + secret keys exist; otherwise pass through.

export default HAS_CLERK
  ? clerkMiddleware()
  : function passthroughMiddleware(_req: NextRequest) {
      return NextResponse.next();
    };

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
