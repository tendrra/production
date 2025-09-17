/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
// Using Link or useRouter for navigation is generally preferred over redirect
// from 'next/navigation' in client components triggered by user actions.
// We'll keep it for now but note the alternative.
import { useRouter } from "next/navigation";
import { BackgroundBeamsWithCollision } from "../ui/background-beams-with-collision";
import { LayoutTextFlipDemo } from "./hero-title";

export function Hero() {
  const router = useRouter(); // Use useRouter hook for navigation

  return (
    <BackgroundBeamsWithCollision>
      <div className="relative mx-auto pt-32 pb-20 flex max-w-7xl flex-col items-center justify-center px-4 min-h-screen">
        {/* Animated Vertical Border - Left (Deep Blue) */}
        <div className="absolute inset-y-0 left-0 h-full w-px bg-gray-800">
          <motion.div
            className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-blue-600 to-transparent"
            animate={{
              top: ["0%", "100%", "0%"],
            }}
            transition={{
              duration: 8,
              ease: "linear",
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        </div>
        {/* Animated Vertical Border - Right (Deep Cyan/Accent Blue) */}
        <div className="absolute inset-y-0 right-0 h-full w-px bg-gray-800">
          <motion.div
            className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-cyan-600 to-transparent" // Using cyan for a complementary deep accent
            animate={{
              top: ["100%", "0%", "100%"],
            }}
            transition={{
              duration: 8,
              ease: "linear",
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        </div>
        {/* Animated Horizontal Border - Top (Deep Blue) */}
        <div className="absolute inset-x-0 top-0 h-px w-full bg-gray-800">
          <motion.div
            className="absolute left-0 h-px w-40 bg-gradient-to-r from-transparent via-blue-600 to-transparent"
            animate={{
              left: ["0%", "100%", "0%"],
            }}
            transition={{
              duration: 8,
              ease: "linear",
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        </div>
        {/* Animated Horizontal Border - Bottom (Deep Cyan/Accent Blue) */}
        <div className="absolute inset-x-0 bottom-0 h-px w-full bg-gray-800">
          <motion.div
            className="absolute right-0 h-px w-40 bg-gradient-to-l from-transparent via-cyan-600 to-transparent" // Added right-to-left animation for bottom border, using cyan
            animate={{
              right: ["0%", "100%", "0%"],
            }}
            transition={{
              duration: 8,
              ease: "linear",
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center">
          {/* Refined Tagline (Deep Blue) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 animate-shimmer inline-block rounded-full bg-gray-800/30 px-6 py-2 text-sm font-medium text-blue-300 backdrop-blur-md border border-blue-500/30" // Adjusted colors for deep dark look with blue accent
          >
            AI-Powered Platform for Builders & Businesses | Templates & Tools
          </motion.div>

          {/* Headline - Kept largely the same as it's already good */}
      <LayoutTextFlipDemo/>

          {/* Refined Paragraph */}
          <p className="max-w-2xl mx-auto mt-4 text-base text-gray-400">
            {" "}
            {/* Adjusted text color for contrast */}
            Tendrra is your all-in-one AI-powered platform. Access templates,
            tools, and resources to accelerate building, learning, and growth
            for startups, developers, and businesses.
          </p>

          {/* Call to Actions (Deep Blue) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => router.push("/studio")} // Use router.push
              className="w-48 transform rounded-lg bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-800 hover:to-blue-950 hover:shadow-lg hover:shadow-blue-500/30" // Adjusted colors and shadow for deep blue
            >
              Get Started Free
            </button>{" "}
            {/* Changed button text for stronger CTA */}
            <button
              onClick={() => router.push("/templates")} // Use router.push
              className="w-48 transform rounded-lg border border-blue-500/30 bg-transparent px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500/10 hover:border-blue-500/50" // Adjusted colors for deep blue hover
            >
              Explore Templates
            </button>
          </motion.div>

          {/* Professional Dashboard Preview (Deep Blue Accents) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.5 }}
            className="relative z-10 mt-20 rounded-xl border border-blue-700/40 bg-neutral-900 p-4 shadow-3xl shadow-blue-900/40 backdrop-blur-sm" // **Changes:** Deeper border color, solid neutral-900 background, stronger/darker shadow, all in blue tones
          >
            <div className="w-full overflow-hidden rounded-lg border border-blue-700/30">
              {" "}
              {/* **Changes:** Deeper border color */}
              {/* Window controls/title bar - Kept similar, slightly adjusted colors */}
              <div className="flex items-center gap-2 bg-gray-950 px-4 py-2 border-b border-blue-700/40">
                {" "}
                {/* **Changes:** Darker background, deeper blue border */}
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/90"></div>{" "}
                  {/* Slightly muted colors */}
                  <div className="h-3 w-3 rounded-full bg-yellow-500/90"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500/90"></div>
                </div>
                <div className="mx-auto text-xs text-gray-500">
                  {" "}
                  {/* Adjusted text color */}
                  tendrra.com/dashboard
                </div>{" "}
                {/* Changed title to URL style */}
              </div>
              {/* Image */}
              <img
                src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0691782844.firebasestorage.app/o/Screenshot%202025-06-04%20034723.png?alt=media&token=8c4fe539-d20d-4eeb-8a92-669c69b0b94a"
                alt="Tendrra Dashboard Preview"
                // Removed bg-gray-800 from img, container handles background
                className="h-auto w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </BackgroundBeamsWithCollision>
  );
}
