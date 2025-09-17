"use client";

import { useEffect, useState } from "react";

interface GlobalLoadingProps {
  isLoading?: boolean;
  message?: string;
  showSpinner?: boolean;
}

export function GlobalLoading({ 
  isLoading = true, 
  message = "Loading...", 
  showSpinner = true 
}: GlobalLoadingProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isLoading) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        <div className="flex flex-col items-center space-y-4">
          {showSpinner && (
            <div className="relative">
              <div className="w-12 h-12 border-4 border-zinc-700 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 w-12 h-12 border-4 border-zinc-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-2">
              {message}
            </h3>
            <div className="flex space-x-1 justify-center">
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Full screen loading overlay
export function FullScreenLoading({ 
  isLoading = true, 
  message = "Loading...",
  showSpinner = true 
}: GlobalLoadingProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isLoading) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <div className="text-center">
        {showSpinner && (
          <div className="mb-6">
            <div className="relative inline-block">
              <div className="w-16 h-16 border-4 border-zinc-700 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-zinc-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        )}
        <h2 className="text-2xl font-bold text-white mb-4">{message}</h2>
        <div className="flex space-x-2 justify-center">
          <div className="w-3 h-3 bg-zinc-400 rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-3 h-3 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );
}

// Page loading component
export function PageLoading({ message = "Loading page..." }: { message?: string }) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="mb-6">
          <div className="relative inline-block">
            <div className="w-20 h-20 border-4 border-zinc-700 rounded-full animate-pulse"></div>
            <div className="absolute inset-0 w-20 h-20 border-4 border-zinc-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">{message}</h2>
        <div className="flex space-x-3 justify-center">
          <div className="w-4 h-4 bg-zinc-400 rounded-full animate-bounce"></div>
          <div className="w-4 h-4 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-4 h-4 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );
} 