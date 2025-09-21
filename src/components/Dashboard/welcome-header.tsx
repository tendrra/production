'use client';

import { useAuth } from '@/lib/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';

export function WelcomeHeader() {
  const { user, loading } = useAuth();

  if (loading || !user) {
    return (
      <div className="flex items-center gap-4 mb-6">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 mb-6 px-4 lg:px-6">
      <Avatar className="h-12 w-12">
        <AvatarImage src={user.image ?? ''} alt={user.name ?? ''} />
        <AvatarFallback>
          {user.name
            ? user.name.charAt(0).toUpperCase()
            : user.email?.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div>
        <h2 className="text-2xl font-bold">Welcome back, {user.name}!</h2>
        <p className="text-muted-foreground">Here's a summary of your account.</p>
      </div>
    </div>
  );
}
