"use client";

import { cn } from "@/lib/utils";

interface PulseLoaderProps {
  className?: string;
}

export function PulseLoader({ className }: PulseLoaderProps) {
  return (
    <div className={cn("flex space-x-1", className)}>
      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
      <div
        className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"
        style={{ animationDelay: "0.1s" }}
      ></div>
      <div
        className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"
        style={{ animationDelay: "0.2s" }}
      ></div>
    </div>
  );
}
