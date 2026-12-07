
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  Asterisk,
  ArrowUpRight,
  ArrowLeft,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   404 ERROR PAGE
======================================== */

export default function NotFound() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 12,
    },
    animate: {
      opacity: 1,
      y: 0,
    },
    transition: {
      duration: reduceMotion ? 0 : 0.6,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  /* Safe Back Navigation */

  function handleGoBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
    }
  }

  return (
    <main
      id="not-found"
      className="
        relative w-full overflow-hidden
        bg-[var(--background)]
        text-[var(--foreground)]
      "
    >
      <section
        aria-labelledby="not-found-heading"
        className="
          zen-section
          py-6! sm:py-7! lg:py-8!
        "
      >
        <div
          className="
            mx-auto w-full
            max-w-[1350px]
            px-5 sm:px-8 lg:px-10
          "
        >
          {/* ==================================
              MAIN ERROR PANEL
          ================================== */}

          <motion.div
            {...reveal()}
            className="
              relative isolate
              overflow-hidden

              rounded-[18px]
              sm:rounded-[22px]

              border border-[var(--border-color)]
              bg-[var(--surface)]

              p-4 sm:p-6 lg:p-8
              transition-colors duration-300
            "
          >
            {/* Adaptive Background Glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0 -z-10

                bg-[radial-gradient(ellipse_at_center,var(--zen-gold-soft),transparent_70%)]
              "
            />

            {/* ==================================
                TOP BRAND SIGNATURE
            ================================== */}

            <motion.div
              {...reveal(0.05)}
              className="
                flex flex-wrap items-center
                justify-between gap-3

                border-b
                border-[var(--border-color)]
                pb-4
              "
            >
              <div
                className="
                  flex items-center gap-2
                  text-[var(--zen-gold)]
                "
              >
                <Asterisk
                  size={17}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <span
                  className="
                    text-[10px] sm:text-[11px]
                    font-medium uppercase
                    tracking-[0.14em]
                  "
                >
                  Zen Marketing LLC
                </span>
              </div>

              <span
                className="
                  text-[10px] sm:text-[11px]
                  font-medium uppercase
                  tracking-[0.14em]
                  text-[var(--muted)]
                "
              >
                Error / 404
              </span>
            </motion.div>

            {/* ==================================
                LARGE OUTLINED 404 ARTWORK
            ================================== */}

            <div
              aria-hidden="true"
              className="
                relative flex items-center
                justify-center overflow-hidden

                py-5 sm:py-7 lg:py-8
                text-[var(--zen-gold)]
              "
            >
              <motion.svg
                viewBox="0 0 500 170"
                fill="none"
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  scale: reduceMotion ? 1 : 0.96,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  delay: reduceMotion ? 0 : 0.1,
                  ease,
                }}
                className="
                  h-auto w-full
                  max-w-[420px]
                  sm:max-w-[520px]
                  lg:max-w-[650px]
                "
              >
                {/* Background Dashed Line */}

                <motion.path
                  d="M15 85H485"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeDasharray="3 7"
                  initial={{
                    opacity: reduceMotion ? 0.3 : 0,
                  }}
                  animate={{ opacity: 0.3 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.8,
                    delay: reduceMotion ? 0 : 0.3,
                  }}
                />

                {/* Large Outlined Number */}

                <motion.text
                  x="250"
                  y="145"
                  textAnchor="middle"
                  fontSize="185"
                  fontWeight="600"
                  letterSpacing="-10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                    strokeDashoffset: reduceMotion ? 0 : 850,
                  }}
                  animate={{
                    opacity: 1,
                    strokeDashoffset: 0,
                  }}
                  style={{
                    strokeDasharray: 850,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 1.5,
                    ease,
                  }}
                >
                  404
                </motion.text>
              </motion.svg>
            </div>

            {/* ==================================
                ERROR CONTENT & ACTIONS
            ================================== */}

            <motion.div
              {...reveal(0.2)}
              className="
                grid grid-cols-1
                items-center gap-5

                sm:grid-cols-[1fr_auto]
                sm:gap-6

                border-y
                border-[var(--border-color)]

                py-5 sm:py-6 lg:py-7
              "
            >
              {/* Error Content */}

              <div className="min-w-0">

                <h1
                  id="not-found-heading"
                  className="
                    text-[28px]
                    sm:text-[34px]
                    lg:text-[40px]

                    font-semibold
                    leading-[1.15]
                    tracking-[-0.035em]
                    text-[var(--foreground)]
                  "
                >
                  This Page Is Missing.

                  <span
                    className="
                      block
                      text-[var(--zen-gold)]
                    "
                  >
                    Your Next Step Is Not.
                  </span>
                </h1>

                <p
                  className="
                    mt-3
                    max-w-[480px]

                    text-[13px] lg:text-[14px]
                    leading-[1.75]
                    text-[var(--muted)]
                  "
                >
                  Return to our website and find
                  what you need.
                </p>
              </div>

              {/* Navigation Buttons */}

              <div
                className="
                  flex w-full flex-col gap-2.5
                  sm:w-[190px]
                  lg:w-[220px]
                "
              >
                {/* Homepage Button */}

                <Link
                  to="/"
                  className="
                    group inline-flex
                    min-h-10 w-full
                    items-center justify-between
                    gap-3

                    rounded-full
                    border border-[var(--zen-gold)]
                    bg-[var(--zen-gold)]

                    px-4 sm:px-5 py-2.5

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
                  Back to Home

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="
                      shrink-0
                      transition-transform duration-300

                      motion-safe:group-hover:translate-x-0.5
                      motion-safe:group-hover:-translate-y-0.5
                    "
                  />
                </Link>

                {/* Go Back Button */}

                <button
                  type="button"
                  onClick={handleGoBack}
                  className="
                    group inline-flex
                    min-h-10 w-full
                    cursor-pointer
                    items-center justify-between
                    gap-3

                    rounded-full
                    border border-[var(--zen-gold)]/60

                    px-4 sm:px-5 py-2.5

                    text-[11px] sm:text-[12px]
                    font-medium
                    text-[var(--zen-gold)]

                    transition-colors duration-300

                    hover:border-[var(--zen-gold)]
                    hover:bg-[var(--zen-gold-soft)]

                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[var(--zen-gold)]
                  "
                >
                  Go Back

                  <ArrowLeft
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="
                      shrink-0
                      transition-transform duration-300

                      motion-safe:group-hover:-translate-x-1
                    "
                  />
                </button>
              </div>
            </motion.div>

            {/* ==================================
                BOTTOM EDITORIAL SIGNATURE
            ================================== */}

            <motion.div
              {...reveal(0.3)}
              className="
                flex flex-wrap
                items-center justify-between
                gap-2

                pt-4
              "
            >
              <span
                className="
                  text-[9px] sm:text-[10px]
                  font-medium uppercase
                  tracking-[0.12em]
                  text-[var(--muted)]
                "
              >
                Page Unavailable
              </span>

              <span
                className="
                  text-[9px] sm:text-[10px]
                  font-medium uppercase
                  tracking-[0.12em]
                  text-[var(--zen-gold)]
                "
              >
                Your Journey Continues.
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
