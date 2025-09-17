import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Protected routes that require authentication
const protectedRoutes = [
    "/dashboard",
    "/profile",
    "/settings",
    // Add more protected routes as needed
];

// Public routes that should redirect to dashboard if user is logged in
const publicRoutes = [
    "/login",
    "/signup",
];

export default async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check if the current path is protected
    const isProtectedRoute = protectedRoutes.some(route =>
        pathname.startsWith(route)
    );

    const isPublicRoute = publicRoutes.some(route =>
        pathname.startsWith(route)
    );

    // For Firebase auth, we'll handle authentication on the client side
    // This middleware will only handle basic route protection
    // The actual authentication check will be done in the components using useAuth

    // Allow all requests to pass through
    // Authentication will be handled by the AuthProvider and individual components
    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};