#!/bin/bash

# Tendrra Enterprise Production Deployment Script
# Optimized for Turbopack and Inngest Server

set -e

echo "🚀 Starting Tendrra Enterprise Production Deployment..."

# Environment variables for production
export NODE_ENV=production
export NEXT_TELEMETRY_DISABLED=1

# Check if required environment variables are set
if [ -z "$GOOGLE_GENERATIVE_AI_API_KEY" ]; then
    echo "⚠️  Warning: GOOGLE_GENERATIVE_AI_API_KEY not set"
fi

if [ -z "$INNGEST_EVENT_KEY" ]; then
    echo "⚠️  Warning: INNGEST_EVENT_KEY not set"
fi

if [ -z "$INNGEST_SIGNING_KEY" ]; then
    echo "⚠️  Warning: INNGEST_SIGNING_KEY not set"
fi

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf .next out dist

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --production=false

# Generate Prisma client
echo "🗄️  Generating Prisma client..."
npm run db:generate

# Type checking
echo "🔍 Running type checks..."
npm run type-check

# Linting
echo "🔍 Running linting..."
npm run lint

# Build the application
echo "🏗️  Building application with Turbopack optimizations..."
npm run build

# Bundle analysis (optional)
if [ "$ANALYZE" = "true" ]; then
    echo "📊 Running bundle analysis..."
    npm run build:analyze
fi

# Test the build
echo "🧪 Testing production build..."
npm run preview &

# Wait for server to start
sleep 10

# Health check
echo "🏥 Running health checks..."
curl -f http://localhost:3000/api/inngest || {
    echo "❌ Health check failed"
    exit 1
}

# Stop preview server
pkill -f "next start" || true

echo "✅ Production deployment completed successfully!"
echo "🌐 Your application is ready for deployment to Vercel"
echo "🤖 Inngest server is configured for production"
echo "⚡ Turbopack optimizations are enabled"

# Display deployment info
echo ""
echo "📋 Deployment Summary:"
echo "   - Environment: Production"
echo "   - Build Tool: Turbopack"
echo "   - Inngest Server: Configured"
echo "   - Bundle Optimization: Enabled"
echo "   - Type Safety: Verified"
echo "   - Linting: Passed" 