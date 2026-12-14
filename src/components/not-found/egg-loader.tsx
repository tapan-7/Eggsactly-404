"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface EggLoaderProps {
  children: React.ReactNode;
}

const FOUR_PATH =
  "M108 12 L144 12 L144 142 L170 142 L170 174 L144 174 L144 210 L106 210 L106 174 L14 174 L14 144 L108 12 Z M106 62 L52 142 L106 142 Z";

export function EggLoader({ children }: EggLoaderProps) {
  const [phase, setPhase] = useState<"loading" | "fading" | "done">("loading");
  const [henMoving, setHenMoving] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 640);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setPhase("done");
      return;
    }

    const perchTimer = window.setTimeout(() => {
      setHenMoving(false);
    }, 4900);

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, 5500);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 5900);

    return () => {
      window.clearTimeout(perchTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return (
    <>
      <div
        className={`transition-opacity duration-400 ${
          phase === "loading" ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {children}
      </div>
      {phase !== "done" && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading Eggsactly 404"
          onClick={() => setPhase("done")}
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-400 select-none cursor-pointer overflow-hidden ${
            phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="relative flex items-end justify-center gap-1 sm:gap-2 md:gap-3">
            {/* Left 4 — smooth initial reveal */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-[18vw] sm:w-[17vw] md:w-[14vw] lg:w-[12.5rem] xl:w-[14rem] text-foreground"
            >
              <svg
                viewBox="0 0 180 220"
                className="w-full h-auto overflow-visible"
                aria-hidden="true"
              >
                <path d={FOUR_PATH} fill="currentColor" fillRule="evenodd" />
              </svg>
            </motion.div>

            {/* Center slot where the egg lands and the hen sits */}
            <div className="relative w-[20vw] sm:w-[19vw] md:w-[16vw] lg:w-[14rem] xl:w-[16rem] aspect-[180/220] flex items-center justify-center">
              {/* 1. Rolls in smoothly from outside left, well below the 4s (y: 32vh)
                  2. Jumps up into the middle upright
                  3. Falls flat to the right (rotate: 90) onto the ground */}
              <motion.div
                initial={{
                  x: "-65vw",
                  y: isMobile ? "26vw" : "32vh",
                  rotate: -720,
                  opacity: 1,
                }}
                animate={{
                  x: ["-65vw", "0vw", "0vw", "0vw", "0vw"],
                  y: isMobile
                    ? ["26vw", "26vw", "-4vw", "0vw", "3vw"]
                    : ["32vh", "32vh", "-3vh", "0vh", "4vh"],
                  rotate: [-720, 0, 0, 0, 90],
                  scaleY: [1, 1, 1.05, 0.96, 1],
                }}
                transition={{
                  duration: 3.4,
                  delay: 0.35,
                  times: [0, 0.52, 0.72, 0.82, 1],
                  ease: "easeInOut",
                }}
                className="relative z-10 w-[82%] h-[82%] flex items-center justify-center"
              >
                <svg
                  viewBox="14 7 36 46"
                  fill="none"
                  aria-hidden="true"
                  className="w-full h-full"
                >
                  <path
                    d="M32 13C23.5 13 17 24.5 17 35.5C17 44.5 23.5 51 32 51C40.5 51 47 44.5 47 35.5C47 24.5 40.5 13 32 13Z"
                    className="fill-foreground"
                  />
                  <path
                    d="M27 13.8C27.5 10.8 29 9.2 30.2 10.6C31 8.4 33 8.4 33.8 10.6C35 9.2 36.5 10.8 37 13.8Z"
                    fill="#FF5500"
                  />
                  <circle cx="32" cy="34" r="5" className="fill-background" />
                </svg>
              </motion.div>

              {/* Hen runs at a steady, visible pace past the center to the leftmost part of the right 4, leaps onto it, then flips back onto the flattened egg */}
              <motion.div
                initial={{
                  x: "-75vw",
                  y: isMobile ? "26vw" : "32vh",
                  opacity: 1,
                }}
                animate={{
                  x: isMobile
                    ? ["-75vw", "2vw", "16.5vw", "16.5vw", "7vw", "0vw"]
                    : ["-75vw", "2vw", "10.5vw", "10.5vw", "5vw", "0vw"],
                  y: isMobile
                    ? ["26vw", "26vw", "-6vw", "2vw", "-16vw", "-7vw"]
                    : ["32vh", "32vh", "-10vh", "2vh", "-22vh", "-7.5vh"],
                  rotate: [0, 0, 12, 0, -18, 0],
                  scaleX: [1, 1, 1, -1, -1, -1],
                  scaleY: [1, 1, 1.06, 0.82, 1.06, 0.86],
                }}
                transition={{
                  duration: 4.1,
                  delay: 0.85,
                  times: [0, 0.56, 0.68, 0.76, 0.88, 1],
                  ease: ["linear", "easeOut", "easeIn", "easeOut", "easeIn"],
                }}
                className="absolute z-20 pointer-events-none w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20"
              >
                <svg
                  viewBox="0 0 80 80"
                  className="w-full h-full overflow-visible text-foreground"
                  aria-hidden="true"
                >
                  <motion.g
                    animate={henMoving ? { y: [0, -3, 0] } : { y: 0 }}
                    transition={{
                      repeat: henMoving ? Infinity : 0,
                      duration: 0.14,
                      ease: "easeInOut",
                    }}
                  >
                    <path
                      d="M20 46 Q12 36 8 28 Q16 32 22 38 Q16 27 14 19 Q23 26 27 36"
                      fill="currentColor"
                    />
                    <path
                      d="M20 46 C20 34, 34 28, 48 34 C58 38, 62 48, 56 56 C50 62, 24 62, 20 46 Z"
                      fill="currentColor"
                    />
                    <circle cx="53" cy="29" r="9.5" fill="currentColor" />
                    <path
                      d="M47 21 Q48 13 52 17 Q55 12 57 18 Q61 15 60 22 Z"
                      fill="currentColor"
                      className="text-primary"
                    />
                    <polygon points="61,27 69,30 61,33" className="fill-primary" />
                    <circle cx="56" cy="27" r="1.4" className="fill-background" />
                    <motion.path
                      d="M30 40 C38 36, 46 40, 46 48 C40 52, 30 50, 30 40 Z"
                      fill="currentColor"
                      className="text-background/25"
                      style={{ originX: "38px", originY: "40px" }}
                      animate={
                        henMoving
                          ? { rotate: [-42, 28, -42], y: [-4, 2, -4] }
                          : { rotate: 0, y: 0 }
                      }
                      transition={{
                        repeat: henMoving ? Infinity : 0,
                        duration: 0.16,
                        ease: "easeInOut",
                      }}
                    />
                    {!henMoving ? (
                      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <line x1="36" y1="59" x2="36" y2="68" />
                        <line x1="34" y1="68" x2="39" y2="68" />
                        <line x1="45" y1="59" x2="45" y2="68" />
                        <line x1="43" y1="68" x2="48" y2="68" />
                      </g>
                    ) : (
                      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <motion.line
                          x1="36"
                          y1="59"
                          x2="34"
                          y2="68"
                          style={{ originX: "36px", originY: "59px" }}
                          animate={{ rotate: [-38, 38, -38] }}
                          transition={{ repeat: Infinity, duration: 0.16 }}
                        />
                        <motion.line
                          x1="45"
                          y1="59"
                          x2="47"
                          y2="68"
                          style={{ originX: "45px", originY: "59px" }}
                          animate={{ rotate: [38, -38, 38] }}
                          transition={{ repeat: Infinity, duration: 0.16 }}
                        />
                      </g>
                    )}
                  </motion.g>
                </svg>
              </motion.div>
            </div>

            {/* Right 4 — smooth initial reveal, nudges right when egg flattens, then reacts to hen's kick-off */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="w-[18vw] sm:w-[17vw] md:w-[14vw] lg:w-[12.5rem] xl:w-[14rem] text-foreground"
            >
              <motion.div
                initial={{ x: 0, rotate: 0 }}
                animate={{
                  x: [0, 0, 28, 28, 36, 28],
                  rotate: [0, 0, 0, 0, 3.5, 0],
                }}
                transition={{
                  duration: 4.3,
                  delay: 0.12,
                  times: [0, 0.7, 0.8, 0.89, 0.93, 0.98],
                  ease: "easeOut",
                }}
              >
                <svg
                  viewBox="0 0 180 220"
                  className="w-full h-auto overflow-visible"
                  aria-hidden="true"
                >
                  <path d={FOUR_PATH} fill="currentColor" fillRule="evenodd" />
                </svg>
              </motion.div>
            </motion.div>
          </div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="mt-16 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60"
          >
            Click anywhere to skip
          </motion.span>
        </div>
      )}
    </>
  );
}
