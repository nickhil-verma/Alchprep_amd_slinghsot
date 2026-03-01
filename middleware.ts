import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Middleware is a no-op during scaffold phase.
// Once real Clerk keys are configured, replace this with clerkMiddleware.
export function middleware(_request: NextRequest) {
    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        "/(api|trpc)(.*)",
    ],
};
