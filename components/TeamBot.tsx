"use client";

import { motion } from "motion/react";
import { hairColors, type Member } from "@/lib/team";

const SHELL = "#F4F7F6";
const VISOR = "#0d2122";
const ORANGE = "#E99836";
const TEAL = "#3cc6b4";
const LINE = "rgba(13,33,34,0.14)";

const badgeColor = { Management: "#F5B35F", Development: ORANGE, Test: TEAL } as const;
const badgeText = { Management: "★", Development: "</>", Test: "✓" } as const;

/**
 * Een collega als Codeclan-robot: dezelfde kop, hetzelfde vizier en het oranje van het logo,
 * met per persoon kapsel, haarkleur, baard en bril.
 */
export default function TeamBot({ m, size = 140, delay = 0 }: { m: Member; size?: number; delay?: number }) {
  const hair = hairColors[m.hairColor];
  const beard = hairColors[m.beardColor ?? m.hairColor];
  const dog = m.kind === "hond";

  return (
    <svg width={size} height={(size * 140) / 120} viewBox="0 0 120 140" fill="none" aria-hidden className="overflow-visible">
      {/* lange haren en staart vallen achter de kop */}
      {(m.hair === "lang" || m.hair === "halflang") && (
        <path
          d={
            m.hair === "lang"
              ? "M22 52 Q20 24 60 22 Q100 24 98 52 L100 104 Q90 110 84 100 L86 56 L34 56 L36 100 Q30 110 20 104 Z"
              : "M22 52 Q20 24 60 22 Q100 24 98 52 L100 84 Q92 90 86 82 L86 56 L34 56 L34 82 Q28 90 20 84 Z"
          }
          fill={hair}
        />
      )}
      {m.hair === "staart" && (
        <g>
          <path d="M92 40 Q114 46 108 80 Q106 96 98 100 Q104 76 92 58 Z" fill={hair} />
          <rect x="91" y="38" width="9" height="6" rx="3" fill={ORANGE} transform="rotate(20 95 41)" />
        </g>
      )}
      {dog && (
        <g fill="#EBDDBE">
          <path d="M26 36 Q8 40 10 70 Q12 84 22 82 Q26 62 30 48 Z" />
          <path d="M94 36 Q112 40 110 70 Q108 84 98 82 Q94 62 90 48 Z" />
        </g>
      )}

      {/* antenne */}
      {m.hair !== "pet" && <line x1="60" y1="12" x2="60" y2="26" stroke="#e8efee" strokeWidth="2.5" strokeLinecap="round" />}
      <motion.circle
        cx="60"
        cy={m.hair === "pet" ? 13 : 10}
        r="4"
        fill={ORANGE}
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ repeat: Infinity, duration: 2.6, delay }}
      />

      {/* oren */}
      {!dog && (
        <>
          <rect x="16" y="48" width="9" height="20" rx="4.5" fill={ORANGE} />
          <rect x="95" y="48" width="9" height="20" rx="4.5" fill={ORANGE} />
        </>
      )}

      {/* kop */}
      <rect x="24" y="28" width="72" height="58" rx="24" fill={dog ? "#F5EBD6" : SHELL} />
      <rect x="24" y="28" width="72" height="58" rx="24" stroke={LINE} />

      {/* baard (onder het vizier, rond de mond) */}
      {m.beard === "stoppel" && (
        <path d="M27 64 Q29 86 60 87 Q91 86 93 64 Q86 80 60 81 Q34 80 27 64 Z" fill={beard} opacity="0.35" />
      )}
      {m.beard === "kort" && <path d="M26 62 Q27 88 60 89 Q93 88 94 62 Q87 79 60 80 Q33 79 26 62 Z" fill={beard} />}
      {m.beard === "vol" && <path d="M25 58 Q24 100 60 103 Q96 100 95 58 Q88 80 60 81 Q32 80 25 58 Z" fill={beard} />}
      {m.beard === "sik" && (
        <g fill={beard}>
          <path d="M48 73 Q60 68 72 73 Q60 71 48 73 Z" stroke={beard} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M52 82 Q60 94 68 82 Q60 86 52 82 Z" />
        </g>
      )}

      {/* haar bovenop */}
      {(m.hair === "kort" || m.hair === "opgeschoren" || m.hair === "lang" || m.hair === "halflang" || m.hair === "staart") && (
        <path d="M22 54 Q20 22 60 22 Q100 22 98 54 Q94 38 76 36 Q60 42 44 36 Q26 38 22 54 Z" fill={hair} />
      )}
      {m.hair === "opgeschoren" && <path d="M38 30 Q52 8 84 18 Q72 20 64 30 Q52 26 38 30 Z" fill={hair} />}
      {m.hair === "krul" && (
        <g fill={hair}>
          {[30, 41, 52, 63, 74, 85].map((x, i) => (
            <circle key={x} cx={x + 2} cy={i % 2 ? 26 : 30} r={10} />
          ))}
          <circle cx="24" cy="42" r="8" />
          <circle cx="96" cy="42" r="8" />
        </g>
      )}
      {m.hair === "kaal" && !dog && <path d="M42 34 Q52 30 62 32" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.9" />}
      {m.hair === "pet" && (
        <g>
          <path d="M24 42 Q24 16 60 16 Q96 16 96 42 Z" fill="#1d2b2c" />
          <path d="M60 37 L112 36 Q115 42 104 43 L60 43 Z" fill="#2a3a3b" />
          <rect x="54" y="26" width="12" height="7" rx="3.5" fill={ORANGE} />
        </g>
      )}

      {/* vizier */}
      <rect x="31" y="44" width="58" height="24" rx="12" fill={VISOR} />
      <motion.g
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{ repeat: Infinity, duration: 4.5, times: [0, 0.46, 0.5, 0.54, 1], delay }}
        style={{ originY: "56px" }}
      >
        <circle cx="47" cy="56" r="5" fill={ORANGE} />
        <circle cx="73" cy="56" r="5" fill={ORANGE} />
      </motion.g>
      {m.glasses && (
        <g stroke="#e8efee" strokeWidth="2" opacity="0.9">
          <rect x="37" y="47.5" width="20" height="17" rx="6" />
          <rect x="63" y="47.5" width="20" height="17" rx="6" />
          <path d="M57 55 Q60 53 63 55" />
        </g>
      )}

      {/* neus voor de hond */}
      {dog && <ellipse cx="60" cy="73" rx="6" ry="4.5" fill={VISOR} />}

      {/* mond: "<" zoals op het logo */}
      <path
        d={dog ? "M54 80 Q60 85 66 80" : "M64 74 L57 77 L64 80"}
        stroke={m.beard === "kort" || m.beard === "vol" ? "#F4F7F6" : ORANGE}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* lijf met badge per vakgebied */}
      <rect x="36" y="94" width="48" height="38" rx="15" fill={dog ? "#F5EBD6" : SHELL} />
      <rect x="36" y="94" width="48" height="38" rx="15" stroke={LINE} />
      <rect x="46" y="104" width="28" height="16" rx="8" fill={badgeColor[m.group]} />
      <text x="60" y="115.5" textAnchor="middle" fontSize="10" fontWeight="700" fill={VISOR} fontFamily="monospace">
        {dog ? "♥" : badgeText[m.group]}
      </text>
    </svg>
  );
}
