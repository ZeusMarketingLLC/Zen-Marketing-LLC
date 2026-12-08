
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Asterisk,
  ArrowUpRight,
  MessagesSquare,
  Layers,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   COMMON SERVICE CTA
======================================== */

export default function ServiceCTA() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 15,
    },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.6,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section
      id="service-cta"
      aria-labelledby="service-cta-heading"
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

        {/* ========================================
            MAIN CTA BENTO GRID
        ======================================== */}

        <div
          className="
            grid grid-cols-1
            items-stretch

            md:grid-cols-[1.25fr_0.75fr]

            gap-3 sm:gap-4 lg:gap-5
          "
        >

          {/* ========================================
              LEFT SIDE — MAIN CTA CONTENT
          ======================================== */}

          <motion.div
            {...reveal()}

            className="
              relative isolate
              flex min-w-0 flex-col
              justify-center overflow-hidden

              rounded-[18px]
              sm:rounded-[20px]
              lg:rounded-[22px]

              border border-[var(--border-color)]
              bg-[var(--surface)]

              p-5 sm:p-7 lg:p-9

              transition-colors duration-300
            "
          >

            {/* Golden Background Glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0 -z-10

                bg-[radial-gradient(ellipse_at_bottom_right,var(--zen-gold-soft),transparent_75%)]
              "
            />

            {/* ========================================
                ROTATING ZEN WATERMARK
            ======================================== */}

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

                -right-20 -top-24

                text-[var(--zen-gold)]
                opacity-[0.045]
              "
            >
              <Asterisk
                strokeWidth={0.8}
                className="
                  h-[260px] w-[260px]
                  sm:h-[320px] sm:w-[320px]
                  lg:h-[420px] lg:w-[420px]
                "
              />
            </motion.div>

            {/* ========================================
                DECORATIVE GOLDEN RINGS
            ======================================== */}

            <svg
              viewBox="0 0 300 300"
              fill="none"
              aria-hidden="true"

              className="
                pointer-events-none
                absolute -z-10

                -bottom-36 -right-24

                h-[300px] w-[300px]
                lg:h-[400px] lg:w-[400px]

                text-[var(--zen-gold)]
                opacity-[0.12]
              "
            >
              {[45, 65, 85, 105, 130].map((radius) => (
                <circle
                  key={radius}
                  cx="150"
                  cy="150"
                  r={radius}

                  stroke="currentColor"
                  strokeWidth="0.8"
                />
              ))}
            </svg>

            {/* CTA Eyebrow */}

            <motion.div
              {...reveal(0.05)}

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
                Your Vision. Our Expertise.
              </span>
            </motion.div>

            {/* ========================================
                MAIN CTA HEADING
            ======================================== */}

            <motion.h2
              id="service-cta-heading"
              {...reveal(0.1)}

              className="
                mt-4

                text-[20px]
                sm:text-[22px]
                lg:text-[26px]

                font-semibold
                leading-[1.3]
                tracking-[-0.025em]

                text-[var(--foreground)]
              "
            >
              Ready for Your

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                Next Business Move?
              </span>
            </motion.h2>

            {/* CTA Description */}

            <motion.p
              {...reveal(0.15)}

              className="
                mt-3 max-w-[480px]

                text-[13px] lg:text-[14px]
                leading-[1.75]

                text-[var(--muted)]
              "
            >
              Tell us about your business and what
              you want to achieve. We will discuss
              the right approach for your project.
            </motion.p>

            {/* ========================================
                PRIMARY CTA BUTTON
            ======================================== */}

            <motion.div
              {...reveal(0.2)}

              className="
                mt-5 sm:mt-6
                flex flex-wrap items-center gap-3
              "
            >
              <Link
                to="/contact"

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

                  text-[11px] sm:text-[12px]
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
                Let Us Get Started

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"

                  className="
                    shrink-0
                    transition-transform duration-300

                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />
              </Link>
            </motion.div>

            {/* ========================================
                BOTTOM BRAND SIGNATURE
            ======================================== */}

            <motion.div
              {...reveal(0.25)}

              className="
                mt-6 sm:mt-7

                flex items-center gap-2

                border-t
                border-[var(--border-color)]

                pt-3 sm:pt-4

                text-[var(--zen-gold)]
              "
            >
              <Asterisk
                size={16}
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
                Zen Marketing LLC
              </span>
            </motion.div>

          </motion.div>

          {/* ========================================
              RIGHT SIDE — CONNECTION CARDS
          ======================================== */}

          <div
            className="
              grid grid-cols-1

              sm:grid-cols-[1.2fr_0.8fr]
              md:grid-cols-1
              md:grid-rows-[1fr_auto]

              gap-3 sm:gap-4 lg:gap-5
            "
          >

            {/* ========================================
                CARD 01 — START A CONVERSATION
            ======================================== */}

            <motion.div
              {...reveal(0.1)}
              className="min-w-0"
            >
              <Link
                to="/contact"

                className="
                  group relative isolate
                  flex h-full min-w-0 flex-col
                  overflow-hidden

                  rounded-[16px]
                  sm:rounded-[18px]
                  lg:rounded-[20px]

                  border border-[var(--zen-gold)]/20

                  bg-[var(--zen-gold-soft)]

                  p-4 sm:p-5 lg:p-6

                  transition-[transform,border-color]
                  duration-300

                  hover:border-[var(--zen-gold)]/70
                  motion-safe:hover:-translate-y-1

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >

                {/* Card Hover Glow */}

                <div
                  aria-hidden="true"

                  className="
                    pointer-events-none
                    absolute inset-0 -z-10

                    bg-[radial-gradient(ellipse_at_top_right,var(--zen-gold-soft),transparent_80%)]

                    opacity-0
                    transition-opacity duration-500

                    group-hover:opacity-100
                  "
                />

                {/* Card Header */}

                <div
                  className="
                    flex items-center
                    justify-between gap-3

                    text-[var(--zen-gold)]
                  "
                >
                  <MessagesSquare
                    size={24}
                    strokeWidth={1.5}
                    aria-hidden="true"

                    className="
                      transition-transform duration-300
                      motion-safe:group-hover:scale-110
                    "
                  />

                  <ArrowUpRight
                    size={21}
                    strokeWidth={1.5}
                    aria-hidden="true"

                    className="
                      transition-transform duration-300

                      motion-safe:group-hover:translate-x-0.5
                      motion-safe:group-hover:-translate-y-0.5
                    "
                  />
                </div>

                {/* ========================================
                    ANIMATED CONVERSATION ARTWORK
                ======================================== */}

                <div
                  aria-hidden="true"

                  className="
                    flex flex-1
                    items-center justify-center

                    min-h-[90px]
                    sm:min-h-[100px]

                    py-3 sm:py-4

                    text-[var(--zen-gold)]
                  "
                >
                  <svg
                    viewBox="0 0 200 115"
                    fill="none"

                    className="
                      h-[95px]
                      sm:h-[110px]
                      lg:h-[125px]

                      w-full max-w-[260px]
                    "
                  >

                    {/* Decorative Orbits */}

                    <g
                      stroke="currentColor"
                      strokeWidth="0.8"
                      opacity=".18"
                    >
                      <ellipse
                        cx="100"
                        cy="57"
                        rx="91"
                        ry="31"
                        transform="rotate(-20 100 57)"
                      />

                      <circle
                        cx="100"
                        cy="57"
                        r="49"
                      />

                      <circle
                        cx="100"
                        cy="57"
                        r="37"
                      />
                    </g>

                    {/* First Message Bubble */}

                    <motion.g
                      animate={
                        reduceMotion
                          ? { y: 0 }
                          : { y: [0, -4, 0] }
                      }

                      transition={{
                        duration: 4.5,
                        repeat: reduceMotion
                          ? 0
                          : Infinity,

                        ease: "easeInOut",
                      }}
                    >
                      <rect
                        x="18"
                        y="10"
                        width="125"
                        height="62"
                        rx="12"

                        fill="var(--surface)"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      />

                      <path
                        d="M35 72V85L52 72"

                        fill="var(--surface)"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M35 29H126M35 41H110M35 53H91"

                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        opacity=".55"
                      />
                    </motion.g>

                    {/* Second Message Bubble */}

                    <motion.g
                      animate={
                        reduceMotion
                          ? { y: 0 }
                          : { y: [0, 4, 0] }
                      }

                      transition={{
                        duration: 4.5,
                        repeat: reduceMotion
                          ? 0
                          : Infinity,

                        ease: "easeInOut",
                      }}
                    >
                      <rect
                        x="100"
                        y="55"
                        width="82"
                        height="41"
                        rx="10"

                        fill="var(--surface)"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      />

                      <path
                        d="M151 96L166 106V96"

                        fill="var(--surface)"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />

                      {/* Animated Typing Dots */}

                      {[123, 141, 159].map((x, index) => (
                        <motion.circle
                          key={x}
                          cx={x}
                          cy="75"
                          r="3"

                          fill="currentColor"

                          animate={{
                            opacity: reduceMotion
                              ? 0.8
                              : [0.3, 1, 0.3],
                          }}

                          transition={{
                            duration: 1.8,
                            delay: reduceMotion
                              ? 0
                              : index * 0.2,

                            repeat: reduceMotion
                              ? 0
                              : Infinity,
                          }}
                        />
                      ))}

                    </motion.g>

                    {/* Decorative Golden Points */}

                    <circle
                      cx="9"
                      cy="57"
                      r="2.5"
                      fill="currentColor"
                    />

                    <circle
                      cx="191"
                      cy="57"
                      r="2.5"
                      fill="currentColor"
                    />

                    <path
                      d="M171 14V24M166 19H176"

                      stroke="currentColor"
                      strokeLinecap="round"
                      opacity=".6"
                    />

                  </svg>
                </div>

                {/* Conversation Card Content */}

                <h3
                  className="
                    mt-auto

                    text-[15px]
                    sm:text-[16px]
                    lg:text-[17px]

                    font-semibold
                    leading-[1.3]

                    text-[var(--foreground)]
                  "
                >
                  Start a Conversation
                </h3>

                <p
                  className="
                    mt-1.5

                    text-[12px] sm:text-[13px]
                    leading-[1.7]

                    text-[var(--muted)]
                  "
                >
                  Connect with our team.
                </p>

              </Link>
            </motion.div>

            {/* ========================================
                CARD 02 — VIEW ALL SERVICES
            ======================================== */}

            <motion.div
              {...reveal(0.2)}
              className="min-w-0"
            >
              <Link
                to="/services"

                className="
                  group relative isolate
                  flex h-full min-w-0
                  items-center overflow-hidden

                  gap-3 sm:gap-4

                  rounded-[14px]
                  sm:rounded-[16px]
                  lg:rounded-[18px]

                  border border-[var(--border-color)]
                  bg-[var(--surface)]

                  p-4 sm:p-5

                  transition-[transform,border-color]
                  duration-300

                  hover:border-[var(--zen-gold)]/60
                  motion-safe:hover:-translate-y-1

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >

                {/* Golden Hover Background */}

                <div
                  aria-hidden="true"

                  className="
                    pointer-events-none
                    absolute inset-0 -z-10

                    bg-[radial-gradient(ellipse_at_right,var(--zen-gold-soft),transparent_75%)]

                    opacity-0
                    transition-opacity duration-500

                    group-hover:opacity-100
                  "
                />

                {/* Services Icon */}

                <div
                  className="
                    flex shrink-0
                    items-center justify-center

                    h-10 w-10
                    sm:h-11 sm:w-11
                    lg:h-12 lg:w-12

                    rounded-[10px]
                    sm:rounded-[12px]

                    bg-[var(--zen-gold-soft)]
                    text-[var(--zen-gold)]

                    transition-transform duration-300

                    motion-safe:group-hover:scale-105
                  "
                >
                  <Layers
                    size={23}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                {/* Services Card Content */}

                <div className="min-w-0 flex-1">

                  <h3
                    className="
                      text-[15px]
                      sm:text-[16px]
                      lg:text-[17px]

                      font-semibold
                      leading-[1.3]

                      text-[var(--foreground)]
                    "
                  >
                    Our Services
                  </h3>

                  <p
                    className="
                      mt-1.5

                      text-[12px] sm:text-[13px]
                      leading-[1.6]

                      text-[var(--muted)]
                    "
                  >
                    Discover what we offer.
                  </p>

                </div>

                {/* Navigation Arrow */}

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.5}
                  aria-hidden="true"

                  className="
                    shrink-0

                    text-[var(--zen-gold)]

                    transition-transform duration-300

                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />

              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
