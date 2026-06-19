import { clerkMiddleware } from "@clerk/nextjs/server";

// Auth is OPTIONAL. The app works without sign-in (progress saved to localStorage).
// Signing in just enables cross-device sync, so we don't protect any routes here.
export default clerkMiddleware();

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
