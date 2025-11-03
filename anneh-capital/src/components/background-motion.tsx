"use client";

import { motion } from "framer-motion";

const GRID_PATTERN =
  "data:image/svg+xml,%3Csvg width='440' height='440' viewBox='0 0 440 440' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop stop-color='%2303163b' stop-opacity='0.35'/%3E%3Cstop stop-color='%23010928' stop-opacity='0.05'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill='none' fill-rule='evenodd' opacity='0.35'%3E%3Cpath d='M0 0h440v440H0z' fill='url(%23g)'/%3E%3Cpath d='M220 0v440M0 220h440' stroke='%2308193b' stroke-width='0.8' stroke-opacity='0.35'/%3E%3C/g%3E%3C/svg%3E";

export function BackgroundMotion() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-500/40 blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.6, 0.8, 0.6],
          rotate: [0, 6, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-400/30 blur-[110px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.35, 0.5, 0.35],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-40 top-12 h-72 w-72 rounded-full bg-amber-300/20 blur-[90px]"
        animate={{
          scale: [1.1, 0.95, 1.1],
          opacity: [0.3, 0.45, 0.3],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(30,64,175,0.18)_0%,_rgba(8,11,23,0.9)_55%,_rgba(4,7,17,1)_100%)]" />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `url("${GRID_PATTERN}")`,
          backgroundSize: "440px 440px",
        }}
      />
    </div>
  );
}

