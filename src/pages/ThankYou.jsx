
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Asterisk,
  ArrowUpRight,
  CircleCheck,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   ANIMATED MESSAGE ARTWORK
======================================== */

function MessageArtwork({ reduceMotion }) {
  return (
    <motion.svg
      viewBox="0 0 220 205"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
      aria-hidden="true"

      animate={
        reduceMotion
          ? { y: 0 }
          : { y: [0, -5, 0] }
      }

      transition={{
        duration: 5,
        repeat: reduceMotion ? 0 : Infinity,
        ease: "easeInOut",
      }}

      className="
        h-full w-full
        max-w-[320px]
      "
    >
      {/* Decorative Orbits */}

      <ellipse
        cx="110"
        cy="102"
        rx="100"
        ry="48"
        transform="rotate(-25 110 102)"
        opacity=".15"
      />

      <ellipse
        cx="110"
        cy="102"
        rx="100"
        ry="48"
        transform="rotate(25 110 102)"
        opacity=".15"
      />

      <circle
        cx="110"
        cy="102"
        r="88"
        opacity=".08"
      />

      {/* Envelope Back */}

      <rect
        x="35"
        y="59"
        width="150"
        height="101"
        rx="9"
        fill="var(--thank-you-art-panel)"
      />

      {/* Animated Message Paper */}

      <motion.g
        initial={{
          opacity: reduceMotion ? 1 : 0,
          y: reduceMotion ? 0 : 20,
        }}

        animate={{
          opacity: 1,
          y: 0,
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.8,
          delay: reduceMotion ? 0 : 0.25,
          ease,
        }}
      >
        <g transform="translate(70 22) rotate(-8 45 45)">
          <rect
            width="90"
            height="83"
            rx="5"
            fill="var(--thank-you-art-paper)"
          />

          {/* Message Lines */}

          <path
            d="M15 19H75M15 30H63M15 41H73M15 52H54"
            opacity=".6"
            strokeLinecap="round"
          />

          <path
            d="M15 67H36"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Message Signature */}

          <path
            d="M62 64V74M58 66L66 72M58 72L66 66"
            strokeLinecap="round"
          />
        </g>
      </motion.g>

      {/* Envelope Front */}

      <path
        d="M35 69L110 119L185 69V151Q185 160 176 160H44Q35 160 35 151Z"
        fill="var(--thank-you-art-panel)"
      />

      <path d="M36 153L88 105" />

      <path d="M184 153L132 105" />

      {/* Confirmation Circle */}

      <motion.g
        initial={{
          opacity: reduceMotion ? 1 : 0,
          scale: reduceMotion ? 1 : 0.75,
        }}

        animate={{
          opacity: 1,
          scale: 1,
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.5,
          delay: reduceMotion ? 0 : 0.65,
          ease,
        }}

        style={{
          transformOrigin: "166px 146px",
        }}
      >
        <circle
          cx="166"
          cy="146"
          r="28"
          fill="var(--thank-you-art-background)"
        />

        <circle
          cx="166"
          cy="146"
          r="22"
          opacity=".3"
        />

        {/* Animated Checkmark */}

        <motion.path
          d="M154 146L163 155L179 137"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"

          initial={{
            pathLength: reduceMotion ? 1 : 0,
          }}

          animate={{
            pathLength: 1,
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.9,
            ease,
          }}
        />
      </motion.g>

      {/* Golden Decorative Points */}

      <circle
        cx="15"
        cy="102"
        r="3"
        fill="currentColor"
      />

      <circle
        cx="205"
        cy="102"
        r="3"
        fill="currentColor"
      />

      <path
        d="M32 35V45M27 40H37"
        opacity=".6"
        strokeLinecap="round"
      />

      <path
        d="M190 176V186M185 181H195"
        opacity=".6"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

/* ========================================
   ADAPTIVE BACKGROUND
======================================== */

function ThankYouBackground({ reduceMotion }) {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* Golden Background Glow */}

      <div
        className="
          absolute inset-0
          bg-[radial-gradient(ellipse_at_bottom_right,var(--zen-gold-soft),transparent_75%)]
        "
      />

      {/* Animated Zen Watermark */}

      <motion.div
        animate={{
          rotate: reduceMotion ? 0 : 360,
        }}

        transition={{
          duration: reduceMotion ? 0 : 120,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}

        className="
          absolute
          -right-[75px]
          -bottom-[120px]

          text-[var(--zen-gold)]
          opacity-[0.045]
        "
      >
        <Asterisk
          strokeWidth={0.8}
          className="
            h-[280px] w-[280px]
            sm:h-[320px] sm:w-[320px]
            lg:h-[400px] lg:w-[400px]
          "
        />
      </motion.div>
    </div>
  );
}

/* ========================================
   MAIN THANK YOU PAGE
======================================== */

export default function ThankYou() {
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

  return (
    <main
      id="thank-you"
      className="
        relative w-full overflow-hidden
        bg-[var(--background)]
        text-[var(--foreground)]
      "
    >
      <section
        aria-labelledby="thank-you-heading"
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
              MAIN THANK YOU BENTO GRID
          ================================== */}

          <div
            className="
              grid grid-cols-1
              items-stretch

              gap-3 sm:gap-4
              lg:gap-5

              md:grid-cols-[1.2fr_0.8fr]
            "
          >
            {/* ==================================
                LEFT SIDE — THANK YOU CONTENT
            ================================== */}

            <motion.div
              {...reveal()}

              className="
                relative isolate
                flex min-w-0
                flex-col justify-center

                overflow-hidden
                rounded-[18px]
                sm:rounded-[22px]

                border border-[var(--border-color)]
                bg-[var(--surface)]

                p-5 sm:p-6 lg:p-8

                transition-colors duration-300
              "
            >
              <ThankYouBackground
                reduceMotion={reduceMotion}
              />

              {/* Eyebrow */}

              <motion.div
                {...reveal(0.05)}

                className="
                  flex items-center gap-2.5
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    h-2 w-2 shrink-0
                    rounded-full
                    bg-[var(--zen-gold)]
                  "
                />

                <span
                  className="
                    text-[10px] sm:text-[11px]
                    font-medium uppercase
                    tracking-[0.14em]
                    text-[var(--zen-gold)]
                  "
                >
                  A New Conversation Begins
                </span>
              </motion.div>

              {/* Main Thank You Heading */}

              <motion.h1
                id="thank-you-heading"
                {...reveal(0.1)}

                className="
                  mt-4

                  text-[28px]
                  sm:text-[34px]
                  lg:text-[40px]

                  font-semibold
                  leading-[1.15]
                  tracking-[-0.035em]

                  text-[var(--foreground)]
                "
              >
                Message Received.

                <span
                  className="
                    block
                    text-[var(--zen-gold)]
                  "
                >
                  Thank You.
                </span>
              </motion.h1>

              {/* Thank You Description */}

              <motion.p
                {...reveal(0.15)}

                className="
                  mt-3
                  max-w-[490px]

                  text-[13px]
                  lg:text-[14px]

                  leading-[1.75]
                  text-[var(--muted)]
                "
              >
                We appreciate the opportunity to learn
                about your business. Our team will be
                in touch to discuss your inquiry.
              </motion.p>

              {/* ==================================
                  NAVIGATION BUTTONS
              ================================== */}

              <motion.div
                {...reveal(0.2)}

                className="
                  mt-5

                  flex flex-wrap
                  items-center
                  gap-2 sm:gap-3
                "
              >
                {/* Homepage Button */}

                <Link
                  to="/"

                  className="
                    group inline-flex
                    min-h-10

                    items-center justify-center
                    gap-2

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
                  Back to Home

                  <ArrowUpRight
                    size={16}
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

                {/* Portfolio Button */}

                <Link
                  to="/portfolio"

                  className="
                    group inline-flex
                    min-h-10

                    items-center justify-center
                    gap-2

                    rounded-full
                    border border-[var(--zen-gold)]/60

                    px-4 sm:px-5
                    py-2.5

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
                  Our Portfolio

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
              </motion.div>

              {/* ==================================
                  BOTTOM BRAND SIGNATURE
              ================================== */}

              <motion.div
                {...reveal(0.25)}

                className="
                  mt-6

                  flex items-center gap-2

                  border-t
                  border-[var(--border-color)]

                  pt-3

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
                  Zen Marketing LLC
                </span>
              </motion.div>
            </motion.div>

            {/* ==================================
                RIGHT SIDE — MESSAGE STATUS
            ================================== */}

            <motion.div
              {...reveal(0.1)}

              className="
                relative isolate
                flex min-w-0 flex-col

                overflow-hidden
                rounded-[18px]
                sm:rounded-[22px]

                border border-[var(--border-color)]

                bg-[#f4f1e9]
                dark:bg-[#19191f]

                [--thank-you-art-panel:#f8fafc]
                dark:[--thank-you-art-panel:#151520]

                [--thank-you-art-paper:#fffdf8]
                dark:[--thank-you-art-paper:#292932]

                [--thank-you-art-background:#f4f1e9]
                dark:[--thank-you-art-background:#19191f]

                p-4 sm:p-5 lg:p-6

                transition-colors duration-300
              "
            >
              {/* Adaptive Background Glow */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-0 -z-10

                  bg-[radial-gradient(ellipse_at_center,var(--zen-gold-soft),transparent_75%)]
                "
              />

              {/* Status Header */}

              <div
                className="
                  flex items-center justify-between
                  gap-3

                  text-[var(--zen-gold)]
                "
              >
                <span
                  className="
                    text-[10px] sm:text-[11px]
                    font-medium uppercase
                    tracking-[0.14em]
                  "
                >
                  Message Status
                </span>

                <CircleCheck
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              {/* Animated Envelope Illustration */}

              <div
                className="
                  flex flex-1
                  items-center justify-center

                  min-h-[170px]
                  sm:min-h-[200px]

                  py-3 sm:py-4

                  text-[var(--zen-gold)]
                "
              >
                <div
                  className="
                    h-[170px]
                    sm:h-[200px]
                    lg:h-[225px]

                    w-full

                    flex items-center justify-center
                  "
                >
                  <MessageArtwork
                    reduceMotion={reduceMotion}
                  />
                </div>
              </div>

              {/* ==================================
                  CONFIRMATION STATUS
              ================================== */}

              <motion.div
                {...reveal(0.4)}

                className="
                  border-t
                  border-[var(--border-color)]

                  pt-3 sm:pt-4
                  text-center
                "
              >
                <h2
                  className="
                    text-[15px]
                    sm:text-[16px]
                    lg:text-[17px]

                    font-semibold
                    text-[var(--zen-gold)]
                  "
                >
                  Successfully Delivered
                </h2>

                <p
                  className="
                    mt-1

                    text-[12px]
                    lg:text-[13px]

                    leading-[1.6]
                    text-[var(--muted)]
                  "
                >
                  Thank you for connecting.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
