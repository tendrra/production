// Jest environment configuration for Tendrra Enterprise

// Set test environment variables
process.env.NODE_ENV = 'test'
process.env.NEXT_PUBLIC_APP_URL = 'http://localhost:3000'

// Mock environment variables for testing
process.env.GOOGLE_GENERATIVE_AI_API_KEY = 'test-api-key'
process.env.INNGEST_EVENT_KEY = 'test-event-key'
process.env.INNGEST_SIGNING_KEY = 'test-signing-key'
process.env.AUTH_SECRET = 'test-auth-secret'

// Disable telemetry in tests
process.env.NEXT_TELEMETRY_DISABLED = '1'

// Mock database URL for testing
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test'

// Mock Vercel environment
process.env.VERCEL_ENV = 'test'
process.env.VERCEL_URL = 'http://localhost:3000' 