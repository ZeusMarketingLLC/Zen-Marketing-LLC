
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Lightbulb,
  ShieldCheck,
  UsersRound,
  Sparkles,
  TrendingUp,
  Target,
  Asterisk,
  ArrowUpRight,
} from "lucide-react";

/* =========================================
   CORE VALUES DATA
========================================= */

const values = [
  {
    number: "01",
    title: "Creativity",
    icon: Lightbulb,
    description:
      "We bring fresh perspectives to every project. Our ideas connect creative thinking with real business goals.",
  },
  {
    number: "02",
    title: "Integrity",
    icon: ShieldCheck,
    description:
      "We believe honest advice and clear communication form the foundation of lasting business relationships.",
  },
  {
    number: "03",
    title: "Collaboration",
    icon: UsersRound,
    description:
      "We listen closely and bring different perspectives together to create work with a shared purpose.",
  },
  {
    number: "04",
    title: "Quality",
    icon: Sparkles,
    description:
      "Every detail matters. We approach each project with care and a commitment to meaningful work.",
  },
  {
    number: "05",
    title: "Continuous Growth",
    icon: TrendingUp,
    description:
      "We stay curious and keep learning as technology and customer needs continue to change.",
  },
  {
    number: "06",
    title: "Accountability",
    icon: Target,
    description:
      "We take ownership of our decisions and remain responsible for the work we deliver.",
  },
];

/* =========================================
   INDIVIDUAL VALUE ACCORDION
========================================= */

function ValueItem({
  value,
  index,
  isActive,
  onToggle,
  reduceMotion,
}) {
  const Icon = value.icon;

  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : 18,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`
        relative overflow-hidden
        border
        transition-colors duration-300
        ${
          isActive
            ? `
              rounded-2xl
              border-[var(--zen-gold)]/25
              bg-[var(--zen-gold-soft)]
            `
            : `
              rounded-xl
              border-transparent
              border-b-[var(--border-color)]
              hover:bg-[var(--surface)]
            `
        }
      `}
    >
      {/* Accordion Button */}

      <h3>
        <button
          type="button"
          id={`core-value-button-${index}`}
          aria-expanded={isActive}
          aria-controls={`core-value-panel-${index}`}
          onClick={onToggle}
          className="
            group flex w-full
            cursor-pointer items-center
            gap-3 sm:gap-4
            rounded-xl
            px-3 py-3.5
            sm:px-4 sm:py-4
            text-left
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-[-2px]
            focus-visible:outline-[var(--zen-gold)]
          "
        >

          {/* Value Number */}

          <span
            aria-hidden="true"
            className="
              w-5 shrink-0
              text-[10px] sm:text-xs
              font-medium
              text-[var(--zen-gold)]
            "
          >
            {value.number}
          </span>

          {/* Value Icon */}

          <span
            className={`
              flex h-10 w-10
              shrink-0 items-center
              justify-center
              rounded-xl border
              sm:h-12 sm:w-12
              transition-colors duration-300
              ${
                isActive
                  ? `
                    border-[#a98743]
                    bg-[#a98743]
                    text-white
                  `
                  : `
                    border-[var(--border-color)]
                    bg-[var(--surface)]
                    text-[var(--zen-gold)]
                    group-hover:border-[var(--zen-gold)]/50
                  `
              }
            `}
          >
            <Icon
              aria-hidden="true"
              strokeWidth={1.6}
              className="
                h-5 w-5
                sm:h-[22px] sm:w-[22px]
              "
            />
          </span>

          {/* Value Title */}

          <span
            className="
              min-w-0 flex-1
              text-[14px] sm:text-[16px]
              lg:text-[17px]
              font-semibold
              leading-snug
              text-[var(--foreground)]
            "
          >
            {value.title}
          </span>

          {/* Animated Arrow */}

          <motion.span
            animate={{
              rotate: isActive ? 45 : 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
            }}
            className="
              shrink-0
              text-[var(--zen-gold)]
            "
          >
            <ArrowUpRight
              aria-hidden="true"
              size={21}
              strokeWidth={1.5}
            />
          </motion.span>
        </button>
      </h3>

      {/* Expandable Description */}

      <div
        id={`core-value-panel-${index}`}
        role="region"
        aria-labelledby={`core-value-button-${index}`}
      >
        <AnimatePresence initial={false}>
          {isActive && (
            <motion.div
              key="description"
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden"
            >
              <p
                className="
                  pb-4 pr-4
                  pl-[88px]
                  sm:pl-[116px]
                  sm:pr-6 sm:pb-5
                  text-[13px] lg:text-[14px]
                  leading-[1.85]
                  text-[var(--muted)]
                "
              >
                {value.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </motion.div>
  );
}

/* =========================================
   MAIN CORE VALUES SECTION
========================================= */

export default function AboutValues() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1];

  function handleToggle(index) {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  }

  return (
    <section
      id="core-values"
      aria-labelledby="core-values-heading"
      className="
        zen-section
        relative w-full overflow-hidden
        scroll-mt-28
        bg-[var(--background)]
        text-[var(--foreground)]
      "
    >
      <div
        className="
          mx-auto w-full
          max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >
        <div
          className="
            grid grid-cols-1
            items-center
            gap-9 sm:gap-12
            lg:grid-cols-[0.95fr_1.05fr]
            lg:gap-16 xl:gap-20
          "
        >

          {/* =====================================
              LEFT SIDE — EDITORIAL CONTENT
          ===================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              ease,
            }}
            className="min-w-0"
          >

            {/* Section Label */}

            <div
              className="
                mb-4 flex
                items-center gap-2.5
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
                  lg:text-xs
                  font-medium uppercase
                  tracking-[0.16em]
                  text-[var(--zen-gold)]
                "
              >
                The Principles Behind Zen
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-7 shrink-0
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* Section Heading */}

            <h2
              id="core-values-heading"
              className="
                text-[22px] sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
                text-[var(--foreground)]
              "
            >
              What Makes Us

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                Who We Are.
              </span>
            </h2>

            {/* Introduction */}

            <p
              className="
                mt-4 max-w-[500px]
                text-[14px] lg:text-[15px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              Our values shape how we think and how we work.
              They guide the relationships we build with
              businesses and the decisions we make every day.
            </p>

            {/* =====================================
                PREMIUM EDITORIAL IMAGE
            ===================================== */}

            <div
              className="
                relative isolate
                mr-2 mt-6
                sm:mr-3 sm:mt-8
              "
            >

              {/* Offset Gold Frame */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -bottom-2 -right-2
                  left-2 top-2
                  sm:-bottom-3 sm:-right-3
                  sm:left-3 sm:top-3
                  rounded-[20px]
                  sm:rounded-[24px]
                  border border-[var(--zen-gold)]
                  opacity-65
                "
              />

              {/* Main Image Container */}

              <div
                className="
                  group relative
                  h-[260px]
                  sm:h-[350px]
                  lg:h-[380px]
                  xl:h-[400px]
                  overflow-hidden
                  rounded-[20px]
                  sm:rounded-[24px]
                  bg-[var(--surface)]
                  shadow-lg
                "
              >

                {/* Workspace Image */}

                <img
                  src="/images/about/about-core-values.webp"
                  alt="Modern office with collaborative workspaces"
                  width={1000}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="
                    h-full w-full object-cover
                    transition-transform duration-700
                    motion-safe:group-hover:scale-105
                  "
                />

                {/* Image Gradient Overlay */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute inset-0
                    bg-gradient-to-t
                    from-black/65
                    via-black/5
                    to-black/10
                  "
                />

                {/* Top Glass Label */}

                <div
                  className="
                    absolute left-4 top-4
                    sm:left-5 sm:top-5
                    flex items-center gap-2
                    rounded-full
                    border border-white/30
                    bg-black/25
                    px-3 py-2
                    backdrop-blur-xl
                  "
                >
                  <Asterisk
                    aria-hidden="true"
                    size={15}
                    strokeWidth={1.5}
                    className="text-[#d8b96c]"
                  />

                  <span
                    className="
                      text-[9px] sm:text-[10px]
                      font-medium uppercase
                      tracking-[0.18em]
                      text-white
                    "
                  >
                    The Zen Way
                  </span>
                </div>

                {/* Bottom Floating Glass Card */}

                <motion.div
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 15,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.7,
                    delay: reduceMotion ? 0 : 0.2,
                    ease,
                  }}
                  className="
                    absolute
                    bottom-4 left-4 right-4
                    sm:bottom-5 sm:left-5 sm:right-5
                    flex items-center
                    gap-3 sm:gap-4
                    rounded-xl sm:rounded-2xl
                    border border-white/20
                    bg-[#19191f]/85
                    p-3.5 sm:p-5
                    shadow-xl
                    backdrop-blur-xl
                  "
                >

                  {/* Brand Symbol */}

                  <div
                    className="
                      flex h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-xl
                      border border-[#d8b96c]/25
                      bg-[#d8b96c]/10
                      sm:h-14 sm:w-14
                    "
                  >
                    <Asterisk
                      aria-hidden="true"
                      strokeWidth={1.3}
                      className="
                        h-7 w-7
                        sm:h-9 sm:w-9
                        text-[#d8b96c]
                      "
                    />
                  </div>

                  {/* Brand Message */}

                  <div>
                    <span
                      className="
                        text-[9px] sm:text-[10px]
                        font-medium uppercase
                        tracking-[0.18em]
                        text-[#d8b96c]
                      "
                    >
                      Our Belief
                    </span>

                    <p
                      className="
                        mt-1
                        text-[16px] sm:text-[20px]
                        lg:text-[22px]
                        font-medium
                        leading-[1.35]
                        text-white
                      "
                    >
                      Good People.

                      <span className="block">
                        Meaningful Work.
                      </span>
                    </p>
                  </div>

                </motion.div>

              </div>
            </div>

            {/* Bottom Brand Signature */}

            <div
              className="
                mt-7 sm:mt-9
                flex items-center
                justify-center gap-3
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-px flex-1
                  bg-[var(--border-color)]
                "
              />

              <span
                className="
                  text-[8px] sm:text-[10px]
                  font-medium uppercase
                  tracking-[0.18em]
                  text-[var(--zen-gold)]
                "
              >
                Purpose in Every Detail
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px flex-1
                  bg-[var(--border-color)]
                "
              />
            </div>

          </motion.div>

          {/* =====================================
              RIGHT SIDE — INTERACTIVE VALUES
          ===================================== */}

          <div className="min-w-0 w-full">

            {/* Values List Heading */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 12,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                ease,
              }}
              className="
                mb-3 sm:mb-4
                flex items-center
                justify-between gap-3
                border-b
                border-[var(--border-color)]
                px-1 pb-3
              "
            >
              <span
                className="
                  text-[10px] sm:text-xs
                  font-semibold uppercase
                  tracking-[0.16em]
                  text-[var(--zen-gold)]
                "
              >
                Our Core Values
              </span>

              <span
                className="
                  text-[10px] sm:text-xs
                  font-medium
                  tracking-[0.15em]
                  text-[var(--zen-gold)]
                "
              >
                01 — 06
              </span>
            </motion.div>

            {/* Interactive Accordion List */}

            <div className="flex flex-col gap-1.5 sm:gap-2">
              {values.map((value, index) => (
                <ValueItem
                  key={value.number}
                  value={value}
                  index={index}
                  isActive={activeIndex === index}
                  onToggle={() => handleToggle(index)}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
