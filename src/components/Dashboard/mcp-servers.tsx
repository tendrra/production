"use client";

import { mcpServers } from "@/lib/constants";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

export default function McpServers() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000); // fake load delay
    return () => clearTimeout(t);
  }, []);

  if (loading) return <McpServersSkeleton />;

  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 p-4">
      {mcpServers.map((server) => {
        return (
          <motion.div
            key={server.qualifiedName}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link href={`/dashboard/server/${server.qualifiedName}`}>
              <Card className="bg-zinc-900 border border-zinc-800 hover:border-purple-500/50 rounded-2xl shadow-md hover:shadow-purple-500/20 transition-all duration-200 h-full cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <img className="w-[50px] h-[50px object containt rounded full boder-1]" src={server.url} />
                    <CardTitle className="text-md font-semibold text-zinc-100 truncate">
                      {server.displayName}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-zinc-400 text-sm line-clamp-3">
                    {server.description.slice(0, 100)}...
                  </CardDescription>
                  <div className="mt-3 text-xs text-zinc-500">
                    {Intl.NumberFormat("en", { notation: "compact" }).format(server.useCount)} uses
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}

export function McpServersSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 p-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 animate-pulse h-40"
        >
          <div className="h-5 w-24 bg-zinc-700 rounded mb-3"></div>
          <div className="h-4 w-full bg-zinc-800 rounded mb-2"></div>
          <div className="h-4 w-3/4 bg-zinc-800 rounded"></div>
        </div>
      ))}
    </div>
  );
}

