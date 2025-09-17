"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, CreditCard, FileText, Sparkles } from "lucide-react";
import Link from "next/link";
import React from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface NavItem {
  title: string;
  href: string;
  icon?: React.ElementType;
  items?: { title: string; href: string }[];
}

const navItems: NavItem[] = [
  {
    title: "Getting Started",
    href: "/sign-up",
    icon: BookOpen,
    items: [
      { title: "AI Agents", href: "/dashboard" },
      { title: "LR Studio", href: "/studio" },
      { title: "Templates", href: "/templates" },
      { title: "Documentation", href: "/docs" },
    ],
  },
  {
    title: "Solutions",
    href: "/solutions",
    icon: Sparkles,
    items: [
      { title: "AI Agents", href: "/solutions/ai-agents" },
      { title: "Content Creation", href: "/solutions/content-creation" },
      { title: "Research Tools", href: "/solutions/research" },
      { title: "Art Generation", href: "/solutions/art-generation" },
    ],
  },
  {
    title: "Studio",
    href: "/studio",
    icon: FileText,
  },

  {
    title: "Documentation",
    href: "/docs",
    icon: BookOpen,
  },
  {
    title: "Pricing",
    href: "/pricing",
    icon: CreditCard,
  },
];

export function MobileSidebar() {
  const [open, setOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string | null>(null);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
          >
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background text-foreground">
        <SheetHeader className="p-4 border-b border-border">
          <SheetTitle className="text-lg font-semibold">Tendrra Menu</SheetTitle>
        </SheetHeader>
        <nav className="space-y-2 p-4">
          {navItems.map((item) => (
            <div key={item.title} className="space-y-1">
              {item.items ? (
                <>
                  <button
                    onClick={() =>
                      setActiveSection(
                        activeSection === item.title ? null : item.title
                      )
                    }
                    className="w-full flex items-center justify-between px-2 py-1.5 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      {item.icon && <item.icon className="h-4 w-4" />}
                      {item.title}
                    </div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transform transition-transform ${activeSection === item.title ? "rotate-180" : ""}`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {activeSection === item.title && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="ml-4 space-y-1"
                      >
                        {item.items.map((subItem) => (
                          <Link
                            key={subItem.title}
                            href={subItem.href}
                            className="block px-2 py-1.5 text-sm text-muted-foreground hover:text-accent-foreground hover:bg-accent rounded-md transition-colors"
                            onClick={() => setOpen(false)}
                          >
                            {subItem.title}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link
                  href={item.href}
                  className="flex items-center gap-2 px-2 py-1.5 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {item.icon && <item.icon className="h-4 w-4" />}
                  {item.title}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
