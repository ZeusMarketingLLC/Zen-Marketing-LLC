
import { motion, useReducedMotion } from "motion/react";

import {
  Asterisk,
  Target,
  ArrowUpRight,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const locations = [
  { x: 75, y: 105 },
  { x: 340, y: 75 },
  { x: 355, y: 205 },
  { x: 85, y: 235 },
];

const connections = [
  "M210 165Q125 30 75 105",
  "M210 165Q230 15 340 75",
  "M210 165Q315 100 355 205",
  "M210 165Q160 260 85 235",
];

/* ========================================
   AREAS GEOGRAPHIC REACH
   PREMIUM CONNECTED MARKETS
======================================== */

export default function AreasReach() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0, x = 0) => ({
    initial: {
      opacity: reduceMotion ? 1 : 0,
      x: reduceMotion ? 0 : x,
      y: reduceMotion ? 0 : 12,
    },

    whileInView: {
      opacity: 1,
      x: 0,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.65,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section
      id="areas-reach"
      aria-labelledby="areas-reach-heading"
      className="
        zen-section relative w-full
        overflow-hidden scroll-mt-28

        bg-[var(--background)]
        text-[var(--foreground)]

        py-6! sm:py-7! lg:py-8!
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >

        <div
          className="
            grid grid-cols-1
            items-center

            md:grid-cols-[1.05fr_0.95fr]

            gap-5 sm:gap-7 lg:gap-12
          "
        >

          {/* ========================================
              LEFT SIDE — PREMIUM NETWORK PANEL
          ======================================== */}

          <motion.div
            {...reveal(0, -15)}

            className="
              group relative isolate
              min-w-0 overflow-hidden

              rounded-[18px]
              sm:rounded-[22px]
              lg:rounded-[24px]

              border border-[var(--border-color)]
              bg-[var(--surface)]

              p-4 sm:p-5 lg:p-6

              transition-colors duration-500

              hover:border-[var(--zen-gold)]/50
            "
          >

            {/* Adaptive Background Glow */}

            <div
              aria-hidden="true"

              className="
                pointer-events-none
                absolute inset-0 -z-10

                bg-[radial-gradient(ellipse_at_center,var(--zen-gold-soft),transparent_80%)]
              "
            />

            {/* Rotating Zen Watermark */}

            <motion.div
              aria-hidden="true"

              animate={{
                rotate: reduceMotion ? 0 : 360,
              }}

              transition={{
                duration: reduceMotion ? 0 : 120,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}

              className="
                pointer-events-none
                absolute -z-10

                -right-24 -top-24

                text-[var(--zen-gold)]
                opacity-[0.035]
              "
            >
              <Asterisk
                strokeWidth={0.7}
                className="h-[330px] w-[330px]"
              />
            </motion.div>

            {/* ========================================
                NETWORK PANEL HEADER
            ======================================== */}

            <div
              className="
                relative flex items-center
                justify-between gap-3

                border-b
                border-[var(--border-color)]

                pb-3 sm:pb-4

                text-[var(--zen-gold)]
              "
            >
              <div className="flex items-center gap-2">

                <motion.span
                  aria-hidden="true"

                  animate={{
                    opacity: reduceMotion
                      ? 1
                      : [0.4, 1, 0.4],
                  }}

                  transition={{
                    duration: 3,
                    repeat: reduceMotion ? 0 : Infinity,
                  }}

                  className="
                    h-1.5 w-1.5 shrink-0
                    rounded-full
                    bg-[var(--zen-gold)]
                  "
                />

                <span
                  className="
                    text-[9px] sm:text-[10px]
                    font-medium uppercase
                    tracking-[0.14em]
                  "
                >
                  Digital Connectivity
                </span>

              </div>

              <Asterisk
                size={19}
                strokeWidth={1.4}
                aria-hidden="true"
              />

            </div>

            {/* ========================================
                MAIN NETWORK SVG ARTWORK
            ======================================== */}

            <div
              aria-hidden="true"

              className="
                relative flex items-center
                justify-center

                py-2 sm:py-3

                text-[var(--zen-gold)]
              "
            >

              <svg
                viewBox="0 0 420 310"
                fill="none"

                className="
                  h-auto w-full
                  max-w-[540px]
                "
              >

                {/* SVG Background Patterns */}

                <defs>

                  <radialGradient id="areas-reach-glow">
                    <stop
                      stopColor="currentColor"
                      stopOpacity=".16"
                    />

                    <stop
                      offset="1"
                      stopColor="currentColor"
                      stopOpacity="0"
                    />
                  </radialGradient>

                  <pattern
                    id="areas-reach-grid"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M20 0H0V20"

                      stroke="currentColor"
                      strokeWidth=".5"
                      opacity=".12"
                    />
                  </pattern>

                </defs>

                {/* Technical Grid */}

                <rect
                  width="420"
                  height="310"
                  fill="url(#areas-reach-grid)"
                />

                <ellipse
                  cx="210"
                  cy="155"
                  rx="190"
                  ry="140"
                  fill="url(#areas-reach-glow)"
                />

                {/* ========================================
                    ANIMATED TOPOGRAPHIC CONTOURS
                ======================================== */}

                <motion.g
                  stroke="currentColor"
                  strokeWidth=".8"
                  opacity=".18"

                  animate={
                    reduceMotion
                      ? { y: 0 }
                      : { y: [0, -5, 0] }
                  }

                  transition={{
                    duration: 7,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {Array.from(
                    { length: 10 },
                    (_, index) => {
                      const offset = index * 16;

                      return (
                        <path
                          key={index}

                          d={`
                            M15 ${90 + offset}
                            Q70 ${15 + offset}
                            150 ${65 + offset}
                            T300 ${55 + offset}
                            T425 ${90 + offset}
                          `}
                        />
                      );
                    }
                  )}
                </motion.g>

                {/* ========================================
                    BACKGROUND ORBITAL RINGS
                ======================================== */}

                <g
                  stroke="currentColor"
                  strokeWidth=".8"
                  opacity=".24"
                >
                  <ellipse
                    cx="210"
                    cy="165"
                    rx="170"
                    ry="75"
                    transform="rotate(-22 210 165)"
                  />

                  <ellipse
                    cx="210"
                    cy="165"
                    rx="140"
                    ry="57"
                    transform="rotate(-22 210 165)"
                  />

                  <circle
                    cx="210"
                    cy="165"
                    r="104"
                  />

                  <circle
                    cx="210"
                    cy="165"
                    r="77"
                    strokeDasharray="3 6"
                  />

                </g>

                {/* ========================================
                    NETWORK CONNECTION PATHS
                ======================================== */}

                {connections.map((path, index) => (

                  <motion.path
                    key={path}
                    d={path}

                    stroke="currentColor"
                    strokeWidth="1.1"

                    initial={{
                      pathLength: reduceMotion ? 1 : 0,
                      opacity: reduceMotion ? 0.45 : 0,
                    }}

                    whileInView={{
                      pathLength: 1,
                      opacity: 0.45,
                    }}

                    viewport={{ once: true }}

                    transition={{
                      duration: reduceMotion ? 0 : 1.4,
                      delay: reduceMotion
                        ? 0
                        : index * 0.15,
                      ease,
                    }}
                  />

                ))}

                {/* ========================================
                    TRAVELING GOLDEN SIGNALS
                ======================================== */}

                {!reduceMotion &&
                  connections.map((path, index) => (

                    <motion.path
                      key={`signal-${index}`}
                      d={path}

                      stroke="currentColor"
                      strokeWidth="2"

                      strokeDasharray="7 100"
                      strokeLinecap="round"

                      initial={{
                        strokeDashoffset: 0,
                      }}

                      animate={{
                        strokeDashoffset: -214,
                      }}

                      transition={{
                        duration: 9,
                        delay: index * 0.25,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />

                  ))
                }

                {/* ========================================
                    ROTATING CENTRAL ORBIT
                ======================================== */}

                <motion.g
                  animate={{
                    rotate: reduceMotion ? 0 : 360,
                  }}

                  transition={{
                    duration: reduceMotion ? 0 : 35,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "linear",
                  }}

                  style={{
                    transformOrigin: "210px 165px",
                  }}
                >
                  <circle
                    cx="210"
                    cy="165"
                    r="53"

                    stroke="currentColor"
                    strokeDasharray="3 7"

                    opacity=".3"
                  />

                  <circle
                    cx="263"
                    cy="165"
                    r="3.5"

                    fill="currentColor"
                  />

                  <circle
                    cx="157"
                    cy="165"
                    r="3.5"

                    fill="currentColor"
                  />
                </motion.g>

                {/* ========================================
                    CENTRAL ZEN NETWORK HUB
                ======================================== */}

                <circle
                  cx="210"
                  cy="165"
                  r="41"

                  fill="var(--surface)"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />

                <circle
                  cx="210"
                  cy="165"
                  r="32"

                  fill="var(--zen-gold-soft)"
                  stroke="currentColor"
                  strokeOpacity=".3"
                />

                <motion.g
                  animate={{
                    rotate: reduceMotion ? 0 : 360,
                  }}

                  transition={{
                    duration: reduceMotion ? 0 : 45,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "linear",
                  }}

                  style={{
                    transformOrigin: "210px 165px",
                  }}
                >
                  <path
                    d="
                      M210 144V186
                      M192 154.5L228 175.5
                      M192 175.5L228 154.5
                    "

                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </motion.g>

                {/* ========================================
                    FLOATING LOCATION MARKERS
                ======================================== */}

                {locations.map(({ x, y }, index) => (

                  <g
                    key={`${x}-${y}`}
                    transform={`translate(${x} ${y})`}
                  >

                    {/* Marker Outer Ring */}

                    <motion.circle
                      r="22"
                      stroke="currentColor"

                      animate={{
                        opacity: reduceMotion
                          ? 0.3
                          : [0.15, 0.5, 0.15],
                      }}

                      transition={{
                        duration: 3,
                        delay: index * 0.4,
                        repeat: reduceMotion ? 0 : Infinity,
                      }}
                    />

                    {/* Marker Glass Background */}

                    <circle
                      r="15"

                      fill="var(--surface)"
                      stroke="currentColor"
                      strokeWidth="1"
                    />

                    {/* Floating Pin */}

                    <motion.g
                      animate={
                        reduceMotion
                          ? { y: 0 }
                          : { y: [0, -3, 0] }
                      }

                      transition={{
                        duration: 4,
                        delay: index * 0.5,

                        repeat: reduceMotion
                          ? 0
                          : Infinity,

                        ease: "easeInOut",
                      }}
                    >

                      <path
                        d="
                          M0 8
                          C-4 2 -8 -2 -8 -7
                          A8 8 0 0 1 8 -7
                          C8 -2 4 2 0 8Z
                        "

                        fill="currentColor"
                      />

                      <circle
                        cy="-7"
                        r="2.8"
                        fill="var(--surface)"
                      />

                    </motion.g>

                  </g>

                ))}

                {/* ========================================
                    FLOATING PANEL — LOCAL INSIGHTS
                ======================================== */}

                <motion.g
                  animate={
                    reduceMotion
                      ? { y: 0 }
                      : { y: [0, -4, 0] }
                  }

                  transition={{
                    duration: 5,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                >

                  <rect
                    x="13"
                    y="15"
                    width="132"
                    height="43"
                    rx="9"

                    fill="var(--surface)"
                    stroke="var(--border-color)"
                  />

                  <rect
                    x="23"
                    y="24"
                    width="25"
                    height="25"
                    rx="6"

                    fill="var(--zen-gold-soft)"
                  />

                  <circle
                    cx="35.5"
                    cy="36.5"
                    r="7"

                    stroke="currentColor"
                  />

                  <circle
                    cx="35.5"
                    cy="36.5"
                    r="3"

                    stroke="currentColor"
                  />

                  <text
                    x="57"
                    y="33"

                    fill="var(--foreground)"
                    fontSize="9"
                    fontWeight="600"
                  >
                    Local Insights
                  </text>

                  <text
                    x="57"
                    y="44"

                    fill="var(--muted)"
                    fontSize="7"
                  >
                    Market Research
                  </text>

                </motion.g>

                {/* ========================================
                    FLOATING PANEL — DIGITAL PRESENCE
                ======================================== */}

                <motion.g
                  animate={
                    reduceMotion
                      ? { y: 0 }
                      : { y: [0, 4, 0] }
                  }

                  transition={{
                    duration: 5,
                    delay: reduceMotion ? 0 : 0.7,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                >

                  <rect
                    x="258"
                    y="252"
                    width="148"
                    height="43"
                    rx="9"

                    fill="var(--surface)"
                    stroke="var(--border-color)"
                  />

                  <rect
                    x="268"
                    y="261"
                    width="25"
                    height="25"
                    rx="6"

                    fill="var(--zen-gold-soft)"
                  />

                  <path
                    d="M274 279L287 266M279 266H287V274"

                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <text
                    x="301"
                    y="270"

                    fill="var(--foreground)"
                    fontSize="9"
                    fontWeight="600"
                  >
                    Digital Presence
                  </text>

                  <text
                    x="301"
                    y="282"

                    fill="var(--muted)"
                    fontSize="7"
                  >
                    Connected Strategy
                  </text>

                </motion.g>

              </svg>

            </div>

            {/* ========================================
                NETWORK PANEL FOOTER
            ======================================== */}

            <div
              className="
                flex flex-wrap
                items-center justify-between

                gap-2

                border-t
                border-[var(--border-color)]

                pt-3 sm:pt-4

                text-[9px] sm:text-[10px]
                font-medium uppercase
                tracking-[0.1em]

                text-[var(--gold,var(--zen-gold))]
              "
            >
              <span>Local Markets</span>

              <Asterisk
                size={13}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span>Connected Strategies</span>
            </div>

          </motion.div>

          {/* ========================================
              RIGHT SIDE — GEOGRAPHIC REACH CONTENT
          ======================================== */}

          <motion.div
            {...reveal(0.1, 15)}

            className="min-w-0"
          >

            {/* Section Eyebrow */}

            <div
              className="
                flex items-center gap-2.5

                text-[var(--zen-gold)]
              "
            >
              <span
                aria-hidden="true"

                className="
                  h-px w-6 sm:w-8
                  shrink-0

                  bg-[var(--zen-gold)]
                "
              />

              <span
                className="
                  text-[10px] sm:text-[11px]

                  font-medium uppercase
                  tracking-[0.14em]
                "
              >
                Our Geographic Reach
              </span>
            </div>

            {/* Section Heading */}

            <h2
              id="areas-reach-heading"

              className="
                mt-3 sm:mt-4

                text-[20px]
                sm:text-[22px]
                lg:text-[26px]

                font-semibold
                leading-[1.3]
                tracking-[-0.025em]

                text-[var(--foreground)]
              "
            >
              Local Connections.

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                Broader Opportunities.
              </span>
            </h2>

            {/* ========================================
                SECTION DESCRIPTION
            ======================================== */}

            <div
              className="
                mt-4

                space-y-3 sm:space-y-4

                text-[13px] lg:text-[14px]
                leading-[1.8]

                text-[var(--muted)]
              "
            >

              <p>
                Business opportunities extend beyond a
                single location. Our digital marketing
                services help companies connect with
                relevant customers across diverse
                American markets.
              </p>

              <p>
                We approach each market with its own
                audience and competitive landscape in
                mind. Your business goals guide our
                strategy from the beginning.
              </p>

            </div>

            {/* ========================================
                MARKET STRATEGY TAGS
            ======================================== */}

            <div
              className="
                mt-5 sm:mt-6

                flex flex-wrap
                items-center gap-2
              "
            >
              {[
                {
                  icon: Target,
                  label: "Local Market Research",
                },
                {
                  icon: ArrowUpRight,
                  label: "Regional Strategy",
                },
                {
                  icon: Asterisk,
                  label: "Digital Collaboration",
                },
              ].map(({ icon: Icon, label }) => (

                <span
                  key={label}

                  className="
                    group inline-flex
                    items-center gap-1.5

                    rounded-full

                    border
                    border-[var(--border-color)]

                    bg-[var(--surface)]

                    px-3 py-2

                    text-[10px] sm:text-[11px]
                    font-medium

                    text-[var(--zen-gold)]

                    transition-colors duration-300

                    hover:border-[var(--zen-gold)]/50
                    hover:bg-[var(--zen-gold-soft)]
                  "
                >

                  <Icon
                    size={13}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  {label}

                </span>

              ))}
            </div>

            {/* ========================================
                BOTTOM BRAND SIGNATURE
            ======================================== */}

            <div
              className="
                mt-5 sm:mt-6

                flex items-center gap-2

                border-t
                border-[var(--border-color)]

                pt-4

                text-[var(--zen-gold)]
              "
            >

              <Asterisk
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span
                className="
                  text-[9px] sm:text-[10px]
                  font-medium uppercase
                  tracking-[0.14em]
                "
              >
                Connected by Purpose.
              </span>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}
