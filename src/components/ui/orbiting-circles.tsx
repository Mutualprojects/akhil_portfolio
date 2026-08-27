"use client";

import React from "react";
import { motion } from "framer-motion";

export interface OrbitingCirclesProps {
  className?: string;
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  radius?: number;
  path?: boolean;
}

export default function OrbitingCircles({
  className = "",
  children,
  reverse = false,
  duration = 20,
  delay = 0,
  radius = 50,
  path = true,
}: OrbitingCirclesProps) {
  return (
    <>
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          className="pointer-events-none absolute inset-0 m-auto h-full w-full"
        >
          <circle
            className="stroke-black/10 stroke-1 dark:stroke-white/10"
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}

      {React.Children.map(children, (child, index) => {
        const count = React.Children.count(children);
        const angle = (360 / count) * index;

        return (
          <motion.div
            className={`absolute flex h-full w-full items-center justify-center rounded-full ${className}`}
            style={{
              width: radius * 2,
              height: radius * 2,
              left: "50%",
              top: "50%",
              x: "-50%",
              y: "-50%",
            }}
            animate={{
              rotate: reverse ? [angle, angle - 360] : [angle, angle + 360],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <motion.div
              style={{
                y: -radius,
              }}
              animate={{
                rotate: reverse ? [-angle, -angle + 360] : [-angle, -angle - 360],
              }}
              transition={{
                duration: duration,
                delay: delay,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute flex items-center justify-center"
            >
              {child}
            </motion.div>
          </motion.div>
        );
      })}
    </>
  );
}
