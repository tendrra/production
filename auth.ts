// Firebase Auth utilities for server-side operations
import { User } from 'firebase/auth';
import { auth } from './src/lib/firebase';

// Re-export Firebase auth for compatibility
export { auth };

// Helper function to get current user (client-side only)
export function getCurrentUser(): User | null {
    if (typeof window === 'undefined') {
        // Server-side: return null, use middleware for protection
        return null;
    }
    return auth.currentUser;
}

// Check if user is authenticated (client-side only)
export function isAuthenticated(): boolean {
    if (typeof window === 'undefined') {
        return false;
    }
    return !!auth.currentUser;
}
