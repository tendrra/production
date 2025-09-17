"use client";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { motion } from "framer-motion";

export function LayoutTextFlipDemo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center"
    >
      {/* Main Headline */}
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white">
        <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
          Your Vision,
        </span>{" "}
        Accelerated
      </h1>

      {/* Subtext Flip Animation */}
      <div className="mt-4 text-lg sm:text-2xl font-medium text-blue-300">
        <LayoutTextFlip
          text=""
          words={[
            "Turn Ideas into Interfaces",
            "Impact with Innovation",
            "Build with Templates & AI Tools",
          ]}
        />
      </div>
    </motion.div>
  );
}
