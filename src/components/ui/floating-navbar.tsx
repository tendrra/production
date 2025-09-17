"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useCallback, useState } from "react";

import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import { ChevronRight, LayoutDashboard, Play, Settings, User } from "lucide-react";
import { redirect } from "next/navigation";
import { Button } from "./button";
import { MobileSidebar } from "./mobile-sidebar";

interface FloatingNavProps {
  navItems: { name: string; link: string }[];
  className?: string;
}

export const FloatingNav = ({ navItems, className }: FloatingNavProps) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);

  // Scroll listener
  useMotionValueEvent(scrollYProgress, "change", useCallback((current) => {
    if (typeof current !== "number") return;
    const prev = scrollYProgress.getPrevious() ?? 0;
    const direction = current - prev;

    if (scrollYProgress.get() < 0.05 || direction < 0) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [scrollYProgress]));
  const { user, userProfile, signOut, loading } = useAuth();
  return (
    <AnimatePresence>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={cn(
          "fixed top-0 inset-x-0 z-[1000] mx-auto flex w-full max-w-[90rem] items-center justify-between px-4 md:px-10 py-2",
          "border border-black/10 shadow-md backdrop-blur-xl bg-background/70",
          className
        )}
        style={{
          border: "1px solid rgba(12, 5, 5, 0.93)",
        }}
      >
        {/* Logo */}
        <Link href="/" aria-label="Go to homepage" className="flex items-center">
        <h4 className="blod text-[18px] font-stretch-extra-expanded shimer animate-accordion-down">T</h4>enddra
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        {!userProfile ? (
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Log in
            </Link>
            <Button
              onClick={() => { redirect('/sign-up') }}
              className="relative bg-black text-white px-4 py-2 overflow-hidden rounded-lg hover:shadow-lg transition-all"
            >
              <a href="/sign-up" className="flex items-center">
                Get Started
                <ChevronRight className="ml-1 size-4" />
              </a>
              {/* shimmer */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_2s_infinite]" />
            </Button>
          </div>
        ) : (
          <>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-8 w-8 rounded-lg cursor-pointer hover:opacity-80 transition-opacity">
                  <AvatarImage src={user?.photoURL || "/user.png"} alt={userProfile?.name || user?.displayName || "user"} />
                  <AvatarFallback className="rounded-lg">
                    {(userProfile?.name || user?.displayName || "U").charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" className="flex items-center">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings" className="flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    Account
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/playground" className="flex items-center">
                    <Play className="mr-2 h-4 w-4" />
                    Playground
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings" className="flex items-center">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

          </>
        )

        }

        {/* Mobile Menu */}
        <div className="md:hidden">
          <MobileSidebar />
        </div>
      </motion.nav>
    </AnimatePresence>
  );
};
