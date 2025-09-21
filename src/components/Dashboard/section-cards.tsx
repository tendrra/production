"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/lib/auth-context";
import { IconTrendingUp } from "@tabler/icons-react";

export default function SectionCards() {
  const { user, userProfile, loading } = useAuth();

  if (loading || !user || !userProfile) {
    // Skeleton loader for flexbox layout
    return (
      <div className="flex flex-col gap-4 px-4 lg:px-6 sm:flex-row sm:flex-wrap sm:gap-6">
        {[...Array(5)].map((_, i) => (
          <Card className="@container/card flex-1 min-w-[140px] max-w-xs" key={i}>
            <CardHeader>
              <Skeleton className="h-4 w-32 mb-2 rounded" />
              <Skeleton className="h-8 w-20 rounded" />
              <Skeleton className="h-6 w-16 mt-2 rounded" />
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <Skeleton className="h-4 w-24 mb-1 rounded" />
              <Skeleton className="h-3 w-32 rounded" />
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 lg:px-6 sm:flex-row sm:flex-wrap sm:gap-6">
      {/* Subscription Type Card */}
      <Card className="@container/card flex-1 min-w-[140px] max-w-xs">
        <CardHeader>
          <CardDescription>Subscription</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {userProfile.role.toUpperCase()}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">{userProfile.role.toUpperCase()}</Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {userProfile.role === "user" ? "Upgrade for more features" : "Active subscription"}
          </div>
          <div className="text-muted-foreground">
            {userProfile.role === "user" ? "Limited access" : "Full access enabled"}
          </div>
        </CardFooter>
      </Card>
      {/* Credits Card */}
      <Card className="@container/card flex-1 min-w-[140px] max-w-xs">
        <CardHeader>
          <CardDescription>Credits</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {userProfile.credits}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp />
              {userProfile.credits > 0 ? "+" : "-"}{userProfile.credits}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {userProfile.credits > 0 ? "Credits available" : "No credits left"} <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Total credits in your account
          </div>
        </CardFooter>
      </Card>
      {/* Daily Usage Card */}
      <Card className="@container/card flex-1 min-w-[140px] max-w-xs">
        <CardHeader>
          <CardDescription>Daily Usage</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {userProfile.usedToday}/{userProfile.dailyLimit}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp />
              {userProfile.dailyLimit - userProfile.usedToday} left
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {userProfile.usedToday < userProfile.dailyLimit ? "Available" : "Limit reached"} <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Messages you can send today
          </div>
        </CardFooter>
      </Card>
      {/* Account Status Card */}
      <Card className="@container/card flex-1 min-w-[140px] max-w-xs">
        <CardHeader>
          <CardDescription>Account Status</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            Active
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp />
              Verified
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Account in good standing <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Created {userProfile.createdAt.toLocaleDateString()}
          </div>
        </CardFooter>
      </Card>
      {/* Last Reset Card */}
      <Card className="@container/card flex-1 min-w-[140px] max-w-xs">
        <CardHeader>
          <CardDescription>Last Reset</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {userProfile.lastReset ? userProfile.lastReset.toLocaleDateString() : "Never"}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp />
              Daily
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Usage resets daily <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Next reset at midnight
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
