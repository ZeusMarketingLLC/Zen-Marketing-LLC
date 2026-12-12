
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Asterisk,
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   SERVICE AREAS HERO
   DESIGN 08 — IMMERSIVE DIGITAL HORIZON
======================================== */

export default function AreasHero() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 15,
    },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section
      id="areas-hero"
      aria-labelledby="areas-hero-heading"
      className="
        zen-section relative w-full
        overflow-hidden

        bg-[var(--background)]
        text-[var(--foreground)]

        py-6! sm:py-7! lg:py-8!
      "
    >

      {/* ========================================
          MAIN CONTAINER
      ======================================== */}

      <div
        className="
          mx-auto w-full max-w-[1350px]

          px-5 sm:px-8 lg:px-10
        "
      >

        {/* ========================================
            BREADCRUMB NAVIGATION
        ======================================== */}

        <motion.nav
          {...reveal()}
          aria-label="Breadcrumb"
          className="mb-4"
        >
          <ol
            className="
              flex flex-wrap items-center
              gap-1.5 sm:gap-2

              text-[10px] sm:text-[11px]

              text-[var(--muted)]
            "
          >
            <li>
              <Link
                to="/"
                className="
                  transition-colors duration-300
                  hover:text-[var(--zen-gold)]
                "
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight size={12} />
            </li>

            <li
              aria-current="page"
              className="text-[var(--zen-gold)]"
            >
              Service Areas
            </li>
          </ol>
        </motion.nav>

        {/* ========================================
            IMMERSIVE HERO PANEL
        ======================================== */}

        <motion.div
          {...reveal(0.05)}

          className="
            relative isolate
            overflow-hidden

            rounded-[18px]
            sm:rounded-[22px]
            lg:rounded-[26px]

            border border-[var(--border-color)]

            bg-[var(--surface)]

            px-5 sm:px-8 lg:px-12

            pt-8 sm:pt-10 lg:pt-12
            pb-4 sm:pb-5

            transition-colors duration-300
          "
        >

          {/* ========================================
              ADAPTIVE GOLDEN BACKGROUND
          ======================================== */}

          <div
            aria-hidden="true"

            className="
              pointer-events-none
              absolute inset-0 -z-10

              bg-[radial-gradient(ellipse_at_center,var(--zen-gold-soft),transparent_75%)]

              opacity-60
            "
          />

          {/* ========================================
              ANIMATED BACKGROUND ARTWORK
          ======================================== */}

          <div
            aria-hidden="true"

            className="
              pointer-events-none
              absolute inset-0 -z-10

              overflow-hidden

              text-[var(--zen-gold)]
            "
          >

            <svg
              viewBox="0 0 1200 480"
              preserveAspectRatio="xMidYMid slice"
              fill="none"

              className="
                h-full w-full
                opacity-60
              "
            >

              {/* ========================================
                  GOLDEN FLOWING WAVES
              ======================================== */}

              <motion.g
                animate={
                  reduceMotion
                    ? {
                        y: 0,
                        scale: 1,
                      }
                    : {
                        y: [0, -18, 0],
                        scale: [1, 1.035, 1],
                      }
                }

                transition={{
                  duration: 8,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}

                style={{
                  transformOrigin: "600px 240px",
                }}

                stroke="currentColor"
                strokeWidth="0.8"
              >

                {Array.from(
                  { length: 12 },

                  (_, index) => {
                    const offset = index * 19;

                    return (
                      <path
                        key={index}

                        d={`
                          M-100 ${110 + offset}
                          Q200 ${-140 + offset}
                          600 ${165 + offset}
                          T1300 ${110 + offset}
                        `}

                        opacity={
                          0.12 +
                          Math.sin(
                            (index / 11) * Math.PI
                          ) * 0.38
                        }
                      />
                    );
                  }
                )}

              </motion.g>

              {/* ========================================
                  ORBITAL BACKGROUND RINGS
              ======================================== */}

              <g
                stroke="currentColor"
                strokeWidth="0.8"
              >

                {[165, 195, 225, 255].map(
                  (radius, index) => (

                    <motion.circle
                      key={radius}

                      cx="600"
                      cy="240"
                      r={radius}

                      strokeDasharray={
                        index === 1
                          ? "3 9"
                          : undefined
                      }

                      initial={{
                        opacity: reduceMotion
                          ? 0.15
                          : 0,
                      }}

                      animate={{
                        opacity: 0.15,
                      }}

                      transition={{
                        duration: reduceMotion
                          ? 0
                          : 1,

                        delay: reduceMotion
                          ? 0
                          : index * 0.15,
                      }}
                    />

                  )
                )}

              </g>

              {/* ========================================
                  ROTATING ORBIT
              ======================================== */}

              <motion.g
                animate={{
                  rotate: reduceMotion ? 0 : 360,
                }}

                transition={{
                  duration: reduceMotion ? 0 : 60,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "linear",
                }}

                style={{
                  transformOrigin: "600px 240px",
                }}
              >

                <ellipse
                  cx="600"
                  cy="240"
                  rx="345"
                  ry="120"

                  transform="rotate(-24 600 240)"

                  stroke="currentColor"
                  strokeWidth="0.8"

                  opacity=".18"
                />

                <circle
                  cx="286"
                  cy="380"
                  r="3.5"

                  fill="currentColor"
                  opacity=".7"
                />

                <circle
                  cx="914"
                  cy="100"
                  r="3.5"

                  fill="currentColor"
                  opacity=".7"
                />

              </motion.g>

              {/* ========================================
                  DECORATIVE PULSING POINTS
              ======================================== */}

              {[
                [100, 140],
                [260, 365],
                [1030, 310],
                [910, 70],
                [1150, 190],
                [480, 430],
              ].map(([x, y], index) => (

                <motion.circle
                  key={`${x}-${y}`}

                  cx={x}
                  cy={y}
                  r="3"

                  fill="currentColor"

                  animate={{
                    opacity: reduceMotion
                      ? 0.6
                      : [0.25, 0.85, 0.25],
                  }}

                  transition={{
                    duration: 3.5,

                    delay: reduceMotion
                      ? 0
                      : index * 0.35,

                    repeat: reduceMotion
                      ? 0
                      : Infinity,

                    ease: "easeInOut",
                  }}
                />

              ))}

            </svg>

          </div>

          {/* ========================================
              CENTER CONTENT BACKGROUND FADE
          ======================================== */}

          <div
            aria-hidden="true"

            className="
              pointer-events-none
              absolute inset-0 -z-10

              bg-[radial-gradient(ellipse_at_center,var(--surface)_18%,transparent_72%)]
            "
          />

          {/* ========================================
              MAIN HERO CONTENT
          ======================================== */}

          <div
            className="
              relative mx-auto

              flex max-w-[750px]
              flex-col items-center

              text-center

              pb-8 sm:pb-10 lg:pb-12
            "
          >

            {/* ========================================
                ANIMATED ZEN SYMBOL
            ======================================== */}

            <motion.div
              {...reveal(0.1)}

              aria-hidden="true"

              className="
                relative

                mb-4 sm:mb-5

                flex items-center justify-center

                h-[60px] w-[60px]
                sm:h-[70px] sm:w-[70px]
                lg:h-[80px] lg:w-[80px]

                text-[var(--zen-gold)]
              "
            >

              {/* Outer Ring */}

              <div
                className="
                  absolute inset-0

                  rounded-full

                  border
                  border-[var(--zen-gold)]/30
                "
              />

              {/* Inner Ring */}

              <div
                className="
                  absolute inset-[7px]

                  rounded-full

                  border
                  border-[var(--zen-gold)]/15

                  bg-[var(--zen-gold-soft)]
                "
              />

              {/* Rotating Asterisk */}

              <motion.div
                animate={{
                  rotate: reduceMotion ? 0 : 360,
                }}

                transition={{
                  duration: reduceMotion ? 0 : 40,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "linear",
                }}

                className="relative"
              >
                <Asterisk
                  strokeWidth={1.1}

                  className="
                    h-9 w-9
                    sm:h-10 sm:w-10
                    lg:h-12 lg:w-12
                  "
                />
              </motion.div>

              {/* Decorative Orbital Point */}

              <motion.div
                animate={{
                  rotate: reduceMotion ? 0 : 360,
                }}

                transition={{
                  duration: reduceMotion ? 0 : 18,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "linear",
                }}

                className="
                  absolute inset-0
                  rounded-full
                "
              >
                <span
                  className="
                    absolute left-1/2 top-0

                    h-1.5 w-1.5

                    -translate-x-1/2
                    -translate-y-1/2

                    rounded-full

                    bg-[var(--zen-gold)]
                  "
                />
              </motion.div>

            </motion.div>

            {/* ========================================
                HERO EYEBROW
            ======================================== */}

            <motion.div
              {...reveal(0.15)}

              className="
                flex items-center justify-center

                gap-2.5 sm:gap-3

                text-[var(--zen-gold)]
              "
            >

              <span
                aria-hidden="true"

                className="
                  h-px w-5 sm:w-8
                  shrink-0

                  bg-[var(--zen-gold)]/60
                "
              />

              <span
                className="
                  text-[10px]
                  sm:text-[11px]

                  font-medium uppercase
                  tracking-[0.22em]
                "
              >
                Our Service Areas
              </span>

              <span
                aria-hidden="true"

                className="
                  h-px w-5 sm:w-8
                  shrink-0

                  bg-[var(--zen-gold)]/60
                "
              />

            </motion.div>

            {/* ========================================
                MAIN HERO HEADING
            ======================================== */}

            <motion.h1
              id="areas-hero-heading"

              {...reveal(0.2)}

              className="
                mt-4 sm:mt-5

                text-[28px]
                sm:text-[34px]
                lg:text-[40px]

                font-semibold

                leading-[1.15]
                tracking-[-0.035em]

                text-[var(--foreground)]
              "
            >

              Rooted in Strategy.

              <span
                className="
                  block

                  mt-1

                  text-[var(--zen-gold)]
                "
              >
                Connected Everywhere.
              </span>

            </motion.h1>

            {/* ========================================
                HERO DESCRIPTION
            ======================================== */}

            <motion.p
              {...reveal(0.25)}

              className="
                mx-auto

                mt-4

                max-w-[490px]

                text-[13px]
                lg:text-[14px]

                leading-[1.8]

                text-[var(--muted)]
              "
            >

              From local businesses to ambitious brands,
              we create digital strategies that reflect
              your market and business goals.

            </motion.p>

            {/* ========================================
                HERO CTA BUTTONS
            ======================================== */}

            <motion.div
              {...reveal(0.3)}

              className="
                mt-6 sm:mt-7

                flex flex-wrap items-center
                justify-center

                gap-2.5 sm:gap-3
              "
            >

              {/* ========================================
                  PRIMARY CTA
              ======================================== */}

              <a
                href="#service-areas"

                className="
                  group inline-flex
                  min-h-10

                  items-center justify-center
                  gap-2.5

                  rounded-full

                  border border-[var(--zen-gold)]

                  bg-[var(--zen-gold)]

                  px-4 sm:px-5
                  py-2.5

                  text-[11px]
                  sm:text-[12px]

                  font-semibold

                  text-[#19191f]

                  transition-colors duration-300

                  hover:bg-[#b9974f]
                  dark:hover:bg-[#e6ca85]

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >

                Discover Where We Serve

                <ArrowDown
                  size={16}
                  strokeWidth={1.6}
                  aria-hidden="true"

                  className="
                    shrink-0

                    transition-transform
                    duration-300

                    motion-safe:group-hover:translate-y-0.5
                  "
                />

              </a>

              {/* ========================================
                  SECONDARY CTA
              ======================================== */}

              <Link
                to="/contact"

                className="
                  group inline-flex
                  min-h-10

                  items-center justify-center
                  gap-2.5

                  rounded-full

                  border
                  border-[var(--zen-gold)]/60

                  bg-[var(--surface)]

                  px-4 sm:px-5
                  py-2.5

                  text-[11px]
                  sm:text-[12px]

                  font-medium

                  text-[var(--zen-gold)]

                  transition-colors
                  duration-300

                  hover:border-[var(--zen-gold)]
                  hover:bg-[var(--zen-gold-soft)]

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >

                Discuss Your Project

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.6}
                  aria-hidden="true"

                  className="
                    shrink-0

                    transition-transform
                    duration-300

                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />

              </Link>

            </motion.div>

          </div>

          {/* ========================================
              BOTTOM BRAND SIGNATURE
          ======================================== */}

          <motion.div
            {...reveal(0.4)}

            className="
              relative

              flex flex-wrap items-center
              justify-center

              gap-x-3 gap-y-2
              sm:gap-x-5

              border-t
              border-[var(--border-color)]

              pt-4 sm:pt-5

              text-[9px]
              sm:text-[10px]

              font-medium uppercase
              tracking-[0.12em]

              text-[var(--muted)]
            "
          >

            <span>
              Local Insight
            </span>

            <Asterisk
              size={13}
              strokeWidth={1.5}
              aria-hidden="true"

              className="text-[var(--zen-gold)]"
            />

            <span>
              Creative Thinking
            </span>

            <Asterisk
              size={13}
              strokeWidth={1.5}
              aria-hidden="true"

              className="text-[var(--zen-gold)]"
            />

            <span>
              Digital Expertise
            </span>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
