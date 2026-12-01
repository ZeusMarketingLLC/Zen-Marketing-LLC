
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

/* ========================================
   PROCESS CONFIGURATION
======================================== */

const ease = [0.22, 1, 0.36, 1];

const steps = [
  {
    id: "discovery",
    number: "01",
    tab: "Understand",
    label: "Discovery",
    title: "Your business comes first.",
    description:
      "We listen to your goals and study your market before creating your marketing plan. Our team identifies opportunities and understands what your customers need from your business.",
  },
  {
    id: "strategy",
    number: "02",
    tab: "Plan",
    label: "Strategy",
    title: "Every action has a purpose.",
    description:
      "We build a clear marketing roadmap based on your audience and competition. Every recommendation connects with your business objectives and available marketing budget.",
  },
  {
    id: "execution",
    number: "03",
    tab: "Create",
    label: "Execution",
    title: "Ideas become real work.",
    description:
      "Our team turns your strategy into websites and creative advertising campaigns. We bring every element together with close attention to quality and brand consistency.",
  },
  {
    id: "performance",
    number: "04",
    tab: "Grow",
    label: "Performance",
    title: "Progress never stands still.",
    description:
      "We measure campaign performance and review the numbers behind your progress. Our team refines the marketing approach based on real data and changing business needs.",
  },
];

/* ========================================
   HOME PROCESS SECTION
======================================== */

export default function HomeProcess() {
  const reduceMotion = useReducedMotion();

  const [selection, setSelection] = useState({
    index: 0,
    rotation: 0,
  });

  const activeStep = selection.index;
  const rotation = selection.rotation;
  const currentStep = steps[activeStep];

  /* ========================================
     SMOOTH ORBIT ROTATION
  ======================================== */

  const selectStep = (nextIndex) => {
    setSelection((previous) => {
      if (nextIndex === previous.index) {
        return previous;
      }

      let difference =
        (nextIndex - previous.index + steps.length) %
        steps.length;

      if (difference > steps.length / 2) {
        difference -= steps.length;
      }

      return {
        index: nextIndex,
        rotation:
          previous.rotation + difference * 90,
      };
    });
  };

  const moveStep = (direction) => {
    setSelection((previous) => ({
      index:
        (previous.index + direction + steps.length) %
        steps.length,

      rotation: previous.rotation + direction * 90,
    }));
  };

  return (
    <section
      id="process"
      aria-labelledby="home-process-heading"
      className="
        zen-section
        relative isolate
        w-full overflow-hidden
        bg-[var(--background)]
        text-[var(--foreground)]
        transition-colors duration-300
      "
    >
      {/* ========================================
          SUBTLE BACKGROUND GLOW
      ======================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-1/2
          h-[350px] w-[350px]
          rounded-full
          bg-[var(--zen-gold-soft)]
          opacity-25 blur-[120px]
        "
      />

      {/* ========================================
          MAIN CONTAINER
      ======================================== */}

      <div
        className="
          relative z-10 mx-auto
          w-full max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >
        {/* ========================================
            SECTION HEADING
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease,
          }}
          className="
            mx-auto mb-6
            max-w-[800px]
            text-center
            sm:mb-8
          "
        >
          {/* Eyebrow */}

          <div
            className="
              mb-4 flex items-center
              justify-center gap-4
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-8
                bg-[var(--zen-gold)]
                sm:w-12
              "
            />

            <span
              className="
                text-[10px]
                font-bold uppercase
                tracking-[0.28em]
                text-[var(--zen-gold)]
                sm:text-[11px]
              "
            >
              The Zen Approach
            </span>

            <span
              aria-hidden="true"
              className="
                h-px w-8
                bg-[var(--zen-gold)]
                sm:w-12
              "
            />
          </div>

          {/* Main Heading */}

          <h2
            id="home-process-heading"
            className="
              text-[22px]
              font-semibold
              leading-[1.3]
              tracking-tight
              sm:text-[26px]
              lg:text-[30px]
            "
          >
            Behind Every Result,{" "}
            <span className="text-[var(--zen-gold)]">
              There Is a Plan.
            </span>
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto mt-3
              max-w-[650px]
              text-[13px]
              leading-[1.8]
              text-[var(--muted)]
              sm:text-[14px]
              lg:text-[15px]
            "
          >
            Four connected stages turn your business
            goals into meaningful marketing actions.
          </p>
        </motion.div>

        {/* ========================================
            MAIN INTERACTIVE CONTENT BOX
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.75,
            ease,
          }}
          className="
            relative isolate
            overflow-hidden
            rounded-[20px]
            border border-[var(--border-color)]
            bg-[var(--surface)]
            p-4
            transition-colors duration-300
            sm:rounded-[24px] sm:p-6
            lg:p-7
          "
        >
          {/* ========================================
              COMPACT PROCESS TABS
              NOW INSIDE MAIN CONTENT BOX
          ======================================== */}

          <div
            role="group"
  aria-label="Marketing process stages"
  style={{
    display: "flex",
    flexDirection: "row",
    flexWrap: "nowrap",
    width: "100%",
  }}
  className="
    mb-5 items-center
    justify-between
    gap-2
    sm:mb-6 sm:gap-4
    lg:gap-6
  "
          >
            {steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <button
                  key={step.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="home-process-content"
                  onClick={() => selectStep(index)}
                  style={{
  flex: "1 1 0%",
  minWidth: 0,
  width: "auto",
}}
className="
  group relative
  flex cursor-pointer
  flex-col items-center justify-center
  gap-1
  rounded-md
  px-0 pb-3 pt-2
  text-center
  outline-none
  sm:flex-row sm:gap-2
  focus-visible:ring-2
  focus-visible:ring-[var(--zen-gold)]
"
                >
                  {/* Step Number */}

                  <span
                    className={`
                      text-[16px]
                      font-semibold
                      leading-none
                      tracking-tight
                      tabular-nums
                      transition-colors duration-300
                      sm:text-[20px]
                      lg:text-[24px]

                      ${
                        isActive
                          ? "text-[var(--zen-gold)]"
                          : "text-[var(--muted)]"
                      }
                    `}
                  >
                    {step.number}
                  </span>

                  {/* Step Label */}

                  <span
                    className={`
                      whitespace-nowrap
                      text-[10px]
                      font-semibold
                      transition-colors duration-300
                      sm:text-[12px]
                      lg:text-[14px]

                      ${
                        isActive
                          ? "text-[var(--foreground)]"
                          : "text-[var(--muted)] group-hover:text-[var(--foreground)]"
                      }
                    `}
                  >
                    {step.tab}
                  </span>

                  {/* Background Progress Line */}

                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute inset-x-0 bottom-0
                      h-[2px]
                      rounded-full
                      bg-[var(--border-color)]
                    "
                  />

                  {/* Animated Active Line */}

                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      layoutId={
                        reduceMotion
                          ? undefined
                          : "zen-process-active-indicator"
                      }
                      className="
                        pointer-events-none
                        absolute inset-x-0 bottom-0
                        h-[2px]
                        rounded-full
                        bg-[var(--zen-gold)]
                      "
                      transition={{
                        duration: reduceMotion ? 0 : 0.5,
                        ease,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* ========================================
              PROCESS CONTENT GRID
          ======================================== */}

          <div
            className="
              grid grid-cols-1
              items-center
              gap-4
              sm:gap-6
              lg:grid-cols-[1.2fr_0.8fr]
              lg:gap-8
            "
          >
            {/* ========================================
                LEFT SIDE — PROCESS CONTENT
            ======================================== */}

            <div
              className="
                relative z-10
                order-last
                flex min-w-0
                flex-col
                items-center
                text-center
                lg:order-first
                lg:items-start
                lg:text-left
                lg:pl-3
              "
            >
              <div
                id="home-process-content"
                aria-live="polite"
                aria-atomic="true"
                className="
                  flex w-full flex-col
                  justify-center
                  min-h-[155px]
                  sm:min-h-[130px]
                  lg:min-h-[150px]
                "
              >
                <AnimatePresence
                  mode="wait"
                  initial={false}
                >
                  <motion.div
                    key={currentStep.id}
                    initial={
                      reduceMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 12,
                          }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={
                      reduceMotion
                        ? { opacity: 1 }
                        : {
                            opacity: 0,
                            y: -8,
                          }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                      ease,
                    }}
                  >
                    {/* Step Eyebrow */}

                    <span
                      className="
                        text-[10px]
                        font-bold uppercase
                        tracking-[0.22em]
                        text-[var(--zen-gold)]
                        sm:text-[11px]
                      "
                    >
                      {currentStep.number}
                      {" — "}
                      {currentStep.label}
                    </span>

                    {/* Step Heading */}

                    <h3
                      className="
                        mt-3
                        text-[20px]
                        font-semibold
                        leading-[1.25]
                        tracking-tight
                        text-[var(--foreground)]
                        sm:text-[24px]
                        lg:text-[28px]
                      "
                    >
                      {currentStep.title}
                    </h3>

                    {/* Step Description */}

                    <p
                      className="
                        mx-auto mt-3
                        max-w-[580px]
                        text-[13px]
                        leading-[1.8]
                        text-[var(--muted)]
                        sm:text-[14px]
                        lg:mx-0 lg:text-[15px]
                      "
                    >
                      {currentStep.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* ========================================
                  PREVIOUS / NEXT NAVIGATION
              ======================================== */}

              <div
                className="
                  mt-4 flex items-center
                  justify-center gap-2.5
                  sm:mt-5
                  lg:justify-start
                "
              >
                {/* Previous Button */}

                <motion.button
                  type="button"
                  aria-label="Previous process stage"
                  onClick={() => moveStep(-1)}
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.92 }
                  }
                  className="
                    group flex
                    h-10 w-10 shrink-0
                    cursor-pointer
                    items-center justify-center
                    rounded-full
                    border border-[var(--border-color)]
                    bg-transparent
                    text-[var(--foreground)]
                    transition-colors duration-300
                    hover:border-[var(--zen-gold)]
                    hover:text-[var(--zen-gold)]
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[var(--zen-gold)]
                    sm:h-11 sm:w-11
                  "
                >
                  <ArrowLeft
                    size={17}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="
                      shrink-0
                      transition-transform duration-300
                      motion-safe:group-hover:-translate-x-0.5
                    "
                  />
                </motion.button>

                {/* Next Button */}

                <motion.button
                  type="button"
                  aria-label="Next process stage"
                  onClick={() => moveStep(1)}
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.92 }
                  }
                  className="
                    group flex
                    h-10 w-10 shrink-0
                    cursor-pointer
                    items-center justify-center
                    rounded-full
                    bg-[#171717]
                    text-white
                    transition-colors duration-300
                    hover:bg-[var(--zen-gold)]
                    hover:text-[#111111]
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[var(--zen-gold)]
                    dark:bg-[var(--zen-gold)]
                    dark:text-[#111111]
                    sm:h-11 sm:w-11
                  "
                >
                  <ArrowRight
                    size={17}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="
                      shrink-0
                      transition-transform duration-300
                      motion-safe:group-hover:translate-x-0.5
                    "
                  />
                </motion.button>

                {/* Current Step Counter */}

                <span
                  className="
                    ml-2
                    text-[11px]
                    font-medium
                    tabular-nums
                    text-[var(--muted)]
                    sm:text-[12px]
                  "
                >
                  <span className="text-[var(--zen-gold)]">
                    {currentStep.number}
                  </span>

                  {" / 04"}
                </span>
              </div>
            </div>

            {/* ========================================
                RIGHT SIDE — COMPACT TRANSPARENT ORBIT
            ======================================== */}

            <div
              aria-hidden="true"
              className="
                relative
  order-first
  mx-auto
  flex shrink-0
  h-[180px] w-[180px]
  items-center justify-center
  bg-transparent
  sm:h-[230px] sm:w-[230px]
  lg:order-last
  lg:h-[260px] lg:w-[260px]
              "
            >
              {/* ========================================
                  TRANSPARENT SVG ORBIT
              ======================================== */}

              <svg
                viewBox="0 0 240 240"
                xmlns="http://www.w3.org/2000/svg"
                style={{
  display: "block",
  width: "100%",
  height: "100%",
  background: "transparent",
}}
                className="
                  absolute inset-0
                  block h-full w-full
                  overflow-visible
                  bg-transparent
                  text-[var(--zen-gold)]
                "
              >
                {/* Outer Ring */}

                <circle
                  cx="120"
                  cy="120"
                  r="105"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.7"
                  opacity="0.2"
                />

                {/* Active Orbit Track */}

                <circle
                  cx="120"
                  cy="120"
                  r="85"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  opacity="0.45"
                />

                {/* Inner Ring */}

                <circle
                  cx="120"
                  cy="120"
                  r="65"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.7"
                  opacity="0.22"
                />

                {/* Transparent Center Circle */}

                <circle
                  cx="120"
                  cy="120"
                  r="51"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  opacity="0.8"
                />

                {/* Decorative Dashed Curve */}

                <path
                  d="M22 175 Q120 240 218 65"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.7"
                  strokeDasharray="4 6"
                  opacity="0.25"
                />

                {/* ========================================
                    STATIONARY ORBIT DOTS
                ======================================== */}

                <g
                  fill="currentColor"
                  opacity="0.35"
                >
                  {/* Top */}

                  <circle
                    cx="120"
                    cy="35"
                    r="3.5"
                  />

                  {/* Right */}

                  <circle
                    cx="205"
                    cy="120"
                    r="3.5"
                  />

                  {/* Bottom */}

                  <circle
                    cx="120"
                    cy="205"
                    r="3.5"
                  />

                  {/* Left */}

                  <circle
                    cx="35"
                    cy="120"
                    r="3.5"
                  />
                </g>

                {/* ========================================
                    SMOOTH ROTATING ACTIVE DOT
                ======================================== */}

                <motion.g
                  initial={false}
                  animate={{
                    rotate: rotation,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.85,
                    ease,
                  }}
                  style={{
                    transformOrigin: "120px 120px",
                    transformBox: "view-box",
                  }}
                >
                  {/* Outer Halo */}

                  <circle
                    cx="120"
                    cy="35"
                    r="13"
                    fill="currentColor"
                    opacity="0.12"
                  />

                  {/* Inner Halo */}

                  <circle
                    cx="120"
                    cy="35"
                    r="9.5"
                    fill="currentColor"
                    opacity="0.18"
                  />

                  {/* Golden Active Dot */}

                  <circle
                    cx="120"
                    cy="35"
                    r="6.5"
                    fill="currentColor"
                  />
                </motion.g>
              </svg>

              {/* ========================================
                  ANIMATED CENTER NUMBER
              ======================================== */}

              <div
                className="
                  pointer-events-none
                  absolute inset-0
                  flex items-center
                  justify-center
                  bg-transparent
                "
              >
                <AnimatePresence
                  mode="wait"
                  initial={false}
                >
                  <motion.span
                    key={currentStep.number}
                    initial={
                      reduceMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 8,
                            scale: 0.95,
                          }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={
                      reduceMotion
                        ? { opacity: 1 }
                        : {
                            opacity: 0,
                            y: -8,
                            scale: 0.95,
                          }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                      ease,
                    }}
                    className="
                      text-[32px]
                      font-semibold
                      leading-none
                      tracking-tight
                      tabular-nums
                      text-[var(--zen-gold)]
                      sm:text-[42px]
                      lg:text-[48px]
                    "
                  >
                    {currentStep.number}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
