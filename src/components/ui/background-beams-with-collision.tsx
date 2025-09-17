"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import React, { forwardRef, useEffect, useRef, useState } from "react";

// 🚀 Main Wrapper Component
export const BackgroundBeamsWithCollision = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);

  // 🎯 Beam Configuration
  const beams = [
    {
      initialX: 10,
      translateX: 10,
      duration: 6,
      repeatDelay: 3,
      delay: 1,
      className: "glow-cyan h-10",
      color: "from-cyan-500 via-cyan-300",
    },
    {
      initialX: 300,
      translateX: 300,
      duration: 4,
      repeatDelay: 5,
      className: "glow-purple h-6",
      color: "from-purple-500 via-purple-300",
    },
    {
      initialX: 700,
      translateX: 700,
      duration: 8,
      repeatDelay: 4,
      className: "glow-blue h-8",
      color: "from-blue-500 via-blue-300",
    },
    {
      initialX: 500,
      translateX: 500,
      duration: 6,
      repeatDelay: 6,
      className: "glow-pink h-12",
      color: "from-pink-500 via-pink-300",
    },
    {
      initialX: 1000,
      translateX: 1000,
      duration: 7,
      repeatDelay: 3,
      className: "glow-emerald h-5",
      color: "from-emerald-500 via-emerald-300",
    },
  ];

  return (
    <div
      ref={parentRef}
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-gray-950 to-black",
        className
      )}
    >
      {/* 🎨 Subtle Noise - Removed noise.png reference */}

      {/* ⚡️ Beam Map */}
      {beams.map((beam, index) => (
        <CollisionMechanism
          key={`beam-${index}`}
          beamOptions={beam}
          containerRef={containerRef}
          parentRef={parentRef}
        />
      ))}

      {children}

      {/* 🛡️ Collision Container */}
      <div
        ref={containerRef}
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full bg-black/50 backdrop-blur-sm"
        style={{
          boxShadow:
            "0 -40px 80px rgba(0, 0, 0, 0.45), 0 0 16px rgba(0, 0, 0, 0.6)",
        }}
      />
    </div>
  );
};

// ⚙️ Beam Component with Collision Detection
const CollisionMechanism = forwardRef<
  HTMLDivElement,
  {
    containerRef: React.RefObject<HTMLDivElement | null>;
    parentRef: React.RefObject<HTMLDivElement | null>;
    beamOptions?: {
      initialX?: number;
      translateX?: number;
      initialY?: number;
      translateY?: number;
      rotate?: number;
      className?: string;
      color?: string;
      duration?: number;
      delay?: number;
      repeatDelay?: number;
    };
  }
>(({ parentRef, containerRef, beamOptions = {} }, ref) => {
  const beamRef = useRef<HTMLDivElement>(null);
  const [collision, setCollision] = useState<{
    detected: boolean;
    coordinates: { x: number; y: number } | null;
  }>({ detected: false, coordinates: null });
  const [beamKey, setBeamKey] = useState(0);
  const [hasCollided, setHasCollided] = useState(false);

  useEffect(() => {
    const checkCollision = () => {
      if (
        beamRef.current &&
        containerRef.current &&
        parentRef.current &&
        !hasCollided
      ) {
        const beamRect = beamRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();
        const parentRect = parentRef.current.getBoundingClientRect();

        if (beamRect.bottom >= containerRect.top) {
          const relativeX =
            beamRect.left - parentRect.left + beamRect.width / 2;
          const relativeY = beamRect.bottom - parentRect.top;

          setCollision({
            detected: true,
            coordinates: { x: relativeX, y: relativeY },
          });
          setHasCollided(true);
        }
      }
    };

    const interval = setInterval(checkCollision, 50);
    return () => clearInterval(interval);
  }, [hasCollided]);

  useEffect(() => {
    if (collision.detected) {
      setTimeout(() => {
        setCollision({ detected: false, coordinates: null });
        setHasCollided(false);
        setBeamKey((prev) => prev + 1);
      }, 2000);
    }
  }, [collision]);

  return (
    <>
      <motion.div
        key={beamKey}
        ref={ref || beamRef}
        initial={{
          y: beamOptions.initialY || -200,
          x: beamOptions.initialX || 0,
          rotate: beamOptions.rotate || 0,
        }}
        animate={{
          y: beamOptions.initialY || 1800,
          x: beamOptions.initialX || 0,
          rotate: beamOptions.rotate || 0,
        }}
        transition={{
          duration: beamOptions.duration || 6,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          delay: beamOptions.delay || 0,
          repeatDelay: beamOptions.repeatDelay || 0,
        }}
        className={cn(
          "absolute left-0 top-0 m-auto w-px rounded-full bg-gradient-to-t to-transparent",
          beamOptions.color,
          beamOptions.className
        )}
      />
      <AnimatePresence>
        {collision.detected && collision.coordinates && (
          <Explosion
            key={`explosion-${collision.coordinates.x}-${collision.coordinates.y}`}
            color={beamOptions.color}
            className={beamOptions.className}
            style={{
              left: `${collision.coordinates.x}px`,
              top: `${collision.coordinates.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
});

CollisionMechanism.displayName = "CollisionMechanism";

// 💥 Explosion Animation
const Explosion = ({
  color,
  ...props
}: React.HTMLProps<HTMLDivElement> & { color?: string }) => {
  const fragments = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    dx: Math.floor(Math.random() * 80 - 40),
    dy: Math.floor(Math.random() * -50 - 10),
  }));

  return (
    <div {...props} className={cn("absolute z-50 h-2 w-2", props.className)}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1.2 }}
        exit={{ opacity: 0, scale: 0.5 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className={cn(
          "absolute -inset-x-10 top-0 m-auto h-2 w-10 rounded-full blur-md",
          color
        )}
      />
      {fragments.map((frag) => (
        <motion.span
          key={frag.id}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{ x: frag.dx, y: frag.dy, opacity: 0 }}
          transition={{
            duration: Math.random() * 1.2 + 0.3,
            ease: "easeOut",
          }}
          className={cn(
            "absolute h-1 w-1 rounded-full blur-sm bg-gradient-to-b to-transparent",
            color
          )}
        />
      ))}
    </div>
  );
};
