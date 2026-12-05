"use client";

import { motion } from "motion/react";

/**
 * Jessy: Codeclan-robot in de stijl van het logo
 * (witte kop, donker vizier, oranje accenten). Knippert en zweeft licht.
 */
export default function JessyRobot({ size = 64, wave = false }: { size?: number; wave?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      {/* antenne */}
      <line x1="32" y1="6" x2="32" y2="13" stroke="#e8efee" strokeWidth="2" strokeLinecap="round" />
      <motion.circle
        cx="32"
        cy="5"
        r="3"
        fill="#E99836"
        animate={{ opacity: [1, 0.45, 1] }}
        transition={{ repeat: Infinity, duration: 2.4 }}
      />

      {/* kop */}
      <motion.g
        animate={wave ? { rotate: [0, -6, 4, 0] } : { rotate: 0 }}
        transition={{ duration: 0.8 }}
        style={{ originX: "32px", originY: "30px" }}
      >
        <rect x="12" y="12" width="40" height="30" rx="12" fill="#F4F7F6" />
        <rect x="12" y="12" width="40" height="30" rx="12" stroke="#0d2122" strokeOpacity="0.15" />
        {/* oren */}
        <rect x="8" y="22" width="5" height="10" rx="2.5" fill="#E99836" />
        <rect x="51" y="22" width="5" height="10" rx="2.5" fill="#E99836" />
        {/* vizier */}
        <rect x="17" y="19" width="30" height="14" rx="7" fill="#0d2122" />
        {/* ogen die knipperen */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ repeat: Infinity, duration: 4, times: [0, 0.46, 0.5, 0.54, 1] }}
          style={{ originY: "26px" }}
        >
          <circle cx="26" cy="26" r="3" fill="#E99836" />
          <circle cx="38" cy="26" r="3" fill="#E99836" />
        </motion.g>
        {/* mond: "<" zoals op het logo */}
        <path d="M34 36.5 L30 38 L34 39.5" stroke="#E99836" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      {/* lijf */}
      <rect x="20" y="44" width="24" height="14" rx="6" fill="#F4F7F6" />
      <rect x="27" y="48" width="10" height="5" rx="2.5" fill="#E99836" />
    </svg>
  );
}
