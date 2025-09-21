'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DashboardCharts() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 px-4 lg:px-6 mt-6">
      <Card>
        <CardHeader>
          <CardTitle>Credits Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] flex items-center justify-center">
            <p className="text-muted-foreground">Chart will be here</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Daily Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] flex items-center justify-center">
            <p className="text-muted-foreground">Chart will be here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
