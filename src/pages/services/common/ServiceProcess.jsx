
import { motion, useReducedMotion } from "motion/react";

import {
  MessagesSquare,
  Target,
  Layers,
  SlidersHorizontal,
  Headset,
  ArrowUpRight,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   COMMON WORKING PROCESS
======================================== */

export default function ServiceProcess() {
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

  const processSteps = [
    {
      number: "02",
      icon: Target,
      title: "Strategy",
      description:
        "We develop a focused plan based on your objectives and business needs.",
      artwork: "strategy",
    },
    {
      number: "03",
      icon: Layers,
      title: "Execution",
      description:
        "Our team puts the approved strategy into action with attention to detail.",
      artwork: "execution",
    },
    {
      number: "04",
      icon: SlidersHorizontal,
      title: "Refinement",
      description:
        "We review our work and make improvements based on feedback and performance.",
      artwork: "refinement",
    },
  ];

  const cardClass = `
    group relative isolate
    flex min-w-0 flex-col
    overflow-hidden

    rounded-[14px]
    sm:rounded-[16px]
    lg:rounded-[18px]

    border border-[var(--border-color)]
    bg-[var(--surface)]

    p-4 sm:p-5 lg:p-6

    transition-[transform,border-color]
    duration-300

    hover:border-[var(--zen-gold)]/50
    motion-safe:hover:-translate-y-1
  `;

  return (
    <section
      id="service-process"
      aria-labelledby="service-process-heading"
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
            COMMON PROCESS BENTO GRID
        ======================================== */}

        <div
          className="
            grid grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3

            gap-3 sm:gap-4 lg:gap-5
          "
        >

          {/* ========================================
              BENTO 01 — SECTION INTRODUCTION
          ======================================== */}

          <motion.div
            {...reveal()}

            className="
              relative isolate
              flex min-w-0 flex-col
              justify-center overflow-hidden

              sm:col-span-2

              rounded-[16px]
              sm:rounded-[18px]
              lg:rounded-[20px]

              border border-[var(--border-color)]
              bg-[var(--surface)]

              p-5 sm:p-7 lg:p-8
            "
          >

            {/* Background Golden Glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0 -z-10

                bg-[radial-gradient(ellipse_at_bottom_right,var(--zen-gold-soft),transparent_75%)]
              "
            />

            {/* Decorative Background Rings */}

            <svg
              viewBox="0 0 280 280"
              fill="none"
              aria-hidden="true"

              className="
                pointer-events-none
                absolute -z-10

                -right-20 -bottom-28

                h-[280px] w-[280px]
                lg:h-[350px] lg:w-[350px]

                text-[var(--zen-gold)]
                opacity-[0.12]
              "
            >
              {[50, 75, 100, 125].map((radius) => (
                <circle
                  key={radius}
                  cx="140"
                  cy="140"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth=".8"
                />
              ))}
            </svg>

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
                Our Working Process
              </span>
            </div>

            {/* Section Heading */}

            <h2
              id="service-process-heading"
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
              Ideas Into Action.

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                Action Into Progress.
              </span>
            </h2>

            {/* Section Description */}

            <p
              className="
                mt-3 max-w-[460px]

                text-[13px] lg:text-[14px]
                leading-[1.75]

                text-[var(--muted)]
              "
            >
              A thoughtful working approach that brings
              clarity to every stage of your project.
              We keep your business goals at the center
              of our decisions.
            </p>

            {/* ========================================
                CONNECTED PROCESS NUMBERS
            ======================================== */}

            <div
              aria-hidden="true"
              className="
                mt-5 sm:mt-6
                flex items-center gap-1.5 sm:gap-2
              "
            >

              {[1, 2, 3, 4, 5].map((step, index) => (
                <div
                  key={step}
                  className="
                    flex items-center
                    gap-1.5 sm:gap-2
                  "
                >
                  <motion.div
                    initial={{
                      opacity: reduceMotion ? 1 : 0,
                      scale: reduceMotion ? 1 : 0.7,
                    }}

                    whileInView={{
                      opacity: 1,
                      scale: 1,
                    }}

                    viewport={{ once: true }}

                    transition={{
                      duration: reduceMotion ? 0 : 0.4,
                      delay: reduceMotion
                        ? 0
                        : index * 0.12,
                      ease,
                    }}

                    className="
                      flex shrink-0
                      items-center justify-center

                      h-7 w-7
                      sm:h-8 sm:w-8

                      rounded-full
                      border border-[var(--zen-gold)]/50

                      bg-[var(--zen-gold-soft)]

                      text-[10px] sm:text-[11px]
                      font-medium
                      text-[var(--zen-gold)]
                    "
                  >
                    {String(step).padStart(2, "0")}
                  </motion.div>

                  {index !== 4 && (
                    <motion.span
                      initial={{
                        scaleX: reduceMotion ? 1 : 0,
                      }}

                      whileInView={{
                        scaleX: 1,
                      }}

                      viewport={{ once: true }}

                      transition={{
                        duration: reduceMotion ? 0 : 0.4,
                        delay: reduceMotion
                          ? 0
                          : index * 0.12 + 0.1,
                      }}

                      className="
                        h-px w-3 sm:w-5
                        origin-left
                        bg-[var(--zen-gold)]
                        opacity-40
                      "
                    />
                  )}
                </div>
              ))}

            </div>
          </motion.div>

          {/* ========================================
              BENTO 02 — DISCOVERY
          ======================================== */}

          <motion.article
            {...reveal(0.08)}

            className={`
              ${cardClass}

              sm:col-span-2
              lg:col-span-1

              bg-[var(--zen-gold-soft)]!
            `}
          >

            {/* Discovery Icon & Step Number */}

            <div
              className="
                flex items-center
                justify-between gap-3

                text-[var(--zen-gold)]
              "
            >
              <MessagesSquare
                size={23}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span
                className="
                  text-[10px] sm:text-[11px]
                  font-medium tracking-[0.12em]
                "
              >
                01 / 05
              </span>
            </div>

            {/* ========================================
                DISCOVERY ARTWORK
            ======================================== */}

            <div
              aria-hidden="true"
              className="
                flex items-center justify-center

                h-[95px] sm:h-[110px]

                my-3
                text-[var(--zen-gold)]
              "
            >
              <svg
                viewBox="0 0 180 100"
                fill="none"

                className="
                  h-full w-full max-w-[230px]
                "
              >

                {/* Background Circles */}

                <circle
                  cx="90"
                  cy="50"
                  r="46"
                  stroke="currentColor"
                  opacity=".15"
                />

                <circle
                  cx="90"
                  cy="50"
                  r="34"
                  stroke="currentColor"
                  opacity=".12"
                />

                {/* First Conversation Bubble */}

                <motion.g
                  animate={
                    reduceMotion
                      ? { y: 0 }
                      : { y: [0, -3, 0] }
                  }

                  transition={{
                    duration: 4,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <rect
                    x="15"
                    y="10"
                    width="112"
                    height="54"
                    rx="11"
                    fill="var(--surface)"
                    stroke="currentColor"
                  />

                  <path
                    d="M30 64V76L48 64"
                    fill="var(--surface)"
                    stroke="currentColor"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M30 26H111M30 36H96M30 46H104"
                    stroke="currentColor"
                    strokeLinecap="round"
                    opacity=".55"
                  />
                </motion.g>

                {/* Second Conversation Bubble */}

                <motion.g
                  animate={
                    reduceMotion
                      ? { y: 0 }
                      : { y: [0, 3, 0] }
                  }

                  transition={{
                    duration: 4,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <rect
                    x="78"
                    y="49"
                    width="88"
                    height="40"
                    rx="9"
                    fill="var(--surface)"
                    stroke="currentColor"
                  />

                  {[108, 122, 136].map((x, index) => (
                    <motion.circle
                      key={x}
                      cx={x}
                      cy="69"
                      r="2.7"
                      fill="currentColor"

                      animate={{
                        opacity: reduceMotion
                          ? 0.8
                          : [0.3, 1, 0.3],
                      }}

                      transition={{
                        duration: 1.8,
                        delay: index * 0.2,
                        repeat: reduceMotion ? 0 : Infinity,
                      }}
                    />
                  ))}
                </motion.g>

              </svg>
            </div>

            {/* Discovery Content */}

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
              Discovery
            </h3>

            <p
              className="
                mt-2

                text-[12px] sm:text-[13px]
                leading-[1.75]

                text-[var(--muted)]
              "
            >
              We understand your business and project
              goals before developing the right approach.
            </p>

          </motion.article>

          {/* ========================================
              BENTO 03–05 — PROCESS STEPS
          ======================================== */}

          {processSteps.map((step, index) => {

            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                {...reveal(0.12 + index * 0.08)}
                className={cardClass}
              >

                {/* Golden Hover Background */}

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
                  <Icon
                    size={23}
                    strokeWidth={1.5}
                    aria-hidden="true"

                    className="
                      transition-transform duration-300
                      motion-safe:group-hover:scale-110
                    "
                  />

                  <span
                    className="
                      text-[10px] sm:text-[11px]
                      font-medium tracking-[0.12em]
                    "
                  >
                    {step.number} / 05
                  </span>
                </div>

                {/* ========================================
                    DYNAMIC PROCESS ARTWORK
                ======================================== */}

                <div
                  aria-hidden="true"
                  className="
                    flex items-center justify-center

                    h-[95px]
                    sm:h-[105px]
                    lg:h-[115px]

                    my-3 sm:my-4

                    text-[var(--zen-gold)]
                  "
                >
                  <svg
                    viewBox="0 0 180 110"
                    fill="none"

                    className="
                      h-full w-full
                      max-w-[240px]
                    "
                  >

                    {/* Common Decorative Rings */}

                    <g
                      stroke="currentColor"
                      opacity=".15"
                    >
                      <circle
                        cx="90"
                        cy="55"
                        r="49"
                      />

                      <circle
                        cx="90"
                        cy="55"
                        r="38"
                      />

                      <ellipse
                        cx="90"
                        cy="55"
                        rx="72"
                        ry="24"
                        transform="rotate(-30 90 55)"
                      />
                    </g>

                    {/* ====================================
                        STRATEGY ARTWORK
                    ==================================== */}

                    {step.artwork === "strategy" && (
                      <g
                        stroke="currentColor"
                        strokeWidth="1.3"
                      >
                        {[30, 20, 10].map((radius, i) => (
                          <motion.circle
                            key={radius}
                            cx="90"
                            cy="55"
                            r={radius}

                            initial={{
                              pathLength: reduceMotion
                                ? 1
                                : 0,
                            }}

                            whileInView={{
                              pathLength: 1,
                            }}

                            viewport={{ once: true }}

                            transition={{
                              duration: reduceMotion
                                ? 0
                                : 0.8,
                              delay: reduceMotion
                                ? 0
                                : i * 0.15,
                            }}
                          />
                        ))}

                        <circle
                          cx="90"
                          cy="55"
                          r="3.5"
                          fill="currentColor"
                        />

                        <motion.path
                          d="M90 55L139 10M122 10H139V27"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"

                          initial={{
                            pathLength: reduceMotion
                              ? 1
                              : 0,
                          }}

                          whileInView={{
                            pathLength: 1,
                          }}

                          viewport={{ once: true }}

                          transition={{
                            duration: reduceMotion ? 0 : 0.8,
                            delay: reduceMotion ? 0 : 0.4,
                          }}
                        />
                      </g>
                    )}

                    {/* ====================================
                        EXECUTION ARTWORK
                    ==================================== */}

                    {step.artwork === "execution" && (
                      <motion.g
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinejoin="round"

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
                        <path
                          d="M43 72L90 95L137 72L90 49Z"
                          fill="var(--surface)"
                        />

                        <path
                          d="M43 54L90 77L137 54L90 31Z"
                          fill="var(--surface)"
                        />

                        <path
                          d="M43 36L90 59L137 36L90 13Z"
                          fill="var(--surface)"
                        />

                        <path
                          d="M43 36L90 59L137 36L90 13Z"
                          fill="currentColor"
                          opacity=".08"
                        />

                        <path
                          d="M74 35L85 45L106 25"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </motion.g>
                    )}

                    {/* ====================================
                        REFINEMENT ARTWORK
                    ==================================== */}

                    {step.artwork === "refinement" && (
                      <g
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      >

                        <path
                          d="M46 29H134M46 55H134M46 81H134"
                          opacity=".6"
                        />

                        {[
                          { x: 68, y: 29, move: 14 },
                          { x: 110, y: 55, move: -14 },
                          { x: 80, y: 81, move: 15 },
                        ].map((slider, i) => (
                          <motion.g
                            key={slider.y}

                            animate={
                              reduceMotion
                                ? { x: 0 }
                                : {
                                    x: [
                                      0,
                                      slider.move,
                                      0,
                                    ],
                                  }
                            }

                            transition={{
                              duration: 4 + i * 0.5,
                              delay: i * 0.2,
                              repeat: reduceMotion
                                ? 0
                                : Infinity,
                              ease: "easeInOut",
                            }}
                          >
                            <circle
                              cx={slider.x}
                              cy={slider.y}
                              r="8"
                              fill="var(--surface)"
                            />

                            <circle
                              cx={slider.x}
                              cy={slider.y}
                              r="2.5"
                              fill="currentColor"
                            />
                          </motion.g>
                        ))}

                      </g>
                    )}

                    {/* Decorative Side Points */}

                    <circle
                      cx="18"
                      cy="55"
                      r="2.5"
                      fill="currentColor"
                      opacity=".7"
                    />

                    <circle
                      cx="162"
                      cy="55"
                      r="2.5"
                      fill="currentColor"
                      opacity=".7"
                    />

                  </svg>
                </div>

                {/* Process Card Heading */}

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
                  {step.title}
                </h3>

                {/* Process Card Description */}

                <p
                  className="
                    mt-2

                    text-[12px] sm:text-[13px]
                    leading-[1.75]

                    text-[var(--muted)]
                  "
                >
                  {step.description}
                </p>

              </motion.article>
            );
          })}

          {/* ========================================
              BENTO 06 — FULL WIDTH SUPPORT
          ======================================== */}

          <motion.article
            {...reveal(0.35)}

            className="
              group relative isolate
              overflow-hidden

              sm:col-span-2
              lg:col-span-3

              rounded-[16px]
              sm:rounded-[18px]

              border border-[var(--border-color)]
              bg-[var(--surface)]

              p-4 sm:p-5 lg:p-6

              transition-colors duration-300

              hover:border-[var(--zen-gold)]/50
            "
          >

            {/* Support Card Golden Glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0 -z-10

                bg-[radial-gradient(ellipse_at_right,var(--zen-gold-soft),transparent_70%)]
              "
            />

            <div
              className="
                flex items-center
                gap-3 sm:gap-5
              "
            >

              {/* Support Icon */}

              <div
                className="
                  flex shrink-0
                  items-center justify-center

                  h-12 w-12
                  sm:h-14 sm:w-14
                  lg:h-16 lg:w-16

                  rounded-[12px]
                  sm:rounded-[14px]

                  border border-[var(--zen-gold)]/20
                  bg-[var(--zen-gold-soft)]

                  text-[var(--zen-gold)]

                  transition-transform duration-300
                  motion-safe:group-hover:scale-105
                "
              >
                <Headset
                  size={29}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              {/* Support Content */}

              <div className="min-w-0 flex-1">

                <div
                  className="
                    text-[9px] sm:text-[10px]

                    font-medium uppercase
                    tracking-[0.12em]

                    text-[var(--zen-gold)]
                  "
                >
                  05 / Continued Support
                </div>

                <h3
                  className="
                    mt-1.5

                    text-[15px]
                    sm:text-[16px]
                    lg:text-[17px]

                    font-semibold
                    leading-[1.3]

                    text-[var(--foreground)]
                  "
                >
                  Our Work Does Not End With Delivery.
                </h3>

                <p
                  className="
                    mt-1.5

                    text-[12px] sm:text-[13px]
                    leading-[1.7]

                    text-[var(--muted)]
                  "
                >
                  We provide progress updates and continued
                  support according to your service agreement.
                </p>

              </div>

              {/* Decorative Arrow */}

              <ArrowUpRight
                size={23}
                strokeWidth={1.4}
                aria-hidden="true"

                className="
                  hidden sm:block shrink-0

                  text-[var(--zen-gold)]

                  transition-transform duration-300

                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />

            </div>
          </motion.article>

        </div>
      </div>
    </section>
  );
}
