# Tendrra Enterprise Monorepo

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Authentication

This project uses [Better Auth](https://www.better-auth.com/) for authentication. The authentication system is already set up with:

- Email/password authentication
- Social login (Google, GitHub)
- Session management
- Protected routes
- User profiles

### Key Files

- `src/lib/auth.ts` - Better Auth configuration
- `src/lib/auth-client.ts` - Client-side authentication hooks
- `src/app/api/auth/[...all]/route.ts` - API routes for authentication
- `middleware.ts` - Route protection middleware

### Environment Variables

To use social login providers, you'll need to set up the following environment variables:

```
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!