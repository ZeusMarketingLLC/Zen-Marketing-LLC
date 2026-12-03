
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Target,
  Sparkles,
  CodeXml,
  TrendingUp,
  Asterisk,
  Quote,
  ArrowUpRight,
} from "lucide-react";

/* =========================================
   MARKETING PHILOSOPHY DATA
========================================= */

const philosophies = [
  {
    number: "01",
    label: "Strategy",
    title: "Strategy First",
    description:
      "We begin by understanding your market and defining clear goals for every campaign. Our decisions reflect your business needs and customer expectations.",
    icon: Target,
    position: "top",
  },
  {
    number: "02",
    label: "Creativity",
    title: "Creativity With Purpose",
    description:
      "We create messages and visuals that reflect your brand identity. Every creative decision helps communicate your message to the right audience.",
    icon: Sparkles,
    position: "right",
  },
  {
    number: "03",
    label: "Technology",
    title: "Technology That Matters",
    description:
      "We bring practical digital tools and web development together. Our technical approach supports better online experiences and everyday business needs.",
    icon: CodeXml,
    position: "bottom",
  },
  {
    number: "04",
    label: "Growth",
    title: "Meaningful Growth",
    description:
      "We focus on measurable progress and lasting business relationships. Performance data helps us identify opportunities and make better marketing decisions.",
    icon: TrendingUp,
    position: "left",
  },
];

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   ECOSYSTEM NODE POSITIONS
========================================= */

const nodePositions = {
  top: "left-1/2 top-[3%] -translate-x-1/2",

  right: "right-0 top-1/2 -translate-y-1/2",

  bottom: "bottom-[3%] left-1/2 -translate-x-1/2",

  left: "left-0 top-1/2 -translate-y-1/2",
};

/* =========================================
   INTERACTIVE ECOSYSTEM NODE
========================================= */

function EcosystemNode({
  item,
  index,
  isActive,
  onSelect,
  reduceMotion,
}) {
  const Icon = item.icon;

  return (
    <div
      className={`
        absolute z-20 w-[28%]
        ${nodePositions[item.position]}
      `}
    >
      <motion.button
        type="button"
        initial={{
          opacity: reduceMotion ? 1 : 0,
          scale: reduceMotion ? 1 : 0.85,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
          delay: reduceMotion ? 0 : index * 0.12,
          ease,
        }}
        whileHover={{
          scale: reduceMotion ? 1 : 1.05,
        }}
        whileTap={{
          scale: reduceMotion ? 1 : 0.97,
        }}
        onClick={onSelect}
        aria-pressed={isActive}
        aria-controls="philosophy-detail"
        className={`
          group relative isolate
          flex w-full cursor-pointer
          flex-col items-center
          justify-center gap-2
          overflow-hidden
          rounded-[14px] sm:rounded-[18px]
          border
          px-1.5 py-3
          sm:px-3 sm:py-4
          lg:py-5
          transition-colors duration-300
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[var(--zen-gold)]
          ${
            isActive
              ? `
                border-[#a98743]
                bg-[#a98743]
                text-white
                shadow-[0_8px_25px_rgba(169,135,67,0.25)]
              `
              : `
                border-[var(--border-color)]
                bg-[var(--surface)]
                text-[var(--foreground)]
                hover:border-[var(--zen-gold)]
              `
          }
        `}
      >

        {/* Active Node Background */}

        {isActive && (
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-8 -top-8
              -z-10 h-24 w-24
              rounded-full
              border border-white/20
            "
          />
        )}

        {/* Node Icon */}

        <Icon
          aria-hidden="true"
          strokeWidth={1.5}
          className={`
            h-6 w-6
            sm:h-8 sm:w-8
            lg:h-9 lg:w-9
            transition-colors duration-300
            ${
              isActive
                ? "text-white"
                : "text-[var(--zen-gold)]"
            }
          `}
        />

        {/* Node Label */}

        <span
          className="
            text-[10px]
            min-[380px]:text-[11px]
            sm:text-[13px]
            lg:text-[14px]
            font-semibold
            leading-tight
          "
        >
          {item.label}
        </span>

      </motion.button>
    </div>
  );
}

/* =========================================
   ANIMATED ORBIT BACKGROUND
========================================= */

function OrbitLines({ reduceMotion }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className="
        pointer-events-none
        absolute inset-0
        h-full w-full
        text-[var(--zen-gold)]
      "
      fill="none"
    >

      {/* Outer Circle */}

      <motion.circle
        cx="200"
        cy="200"
        r="145"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.25"
        initial={{
          pathLength: reduceMotion ? 1 : 0,
        }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 1.5,
          ease,
        }}
      />

      {/* Animated Dashed Circle */}

      <motion.g
        animate={{
          rotate: reduceMotion ? 0 : 360,
        }}
        transition={{
          duration: 50,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        style={{
          transformOrigin: "200px 200px",
        }}
      >
        <circle
          cx="200"
          cy="200"
          r="116"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.4"
          strokeDasharray="4 8"
        />

        <circle
          cx="316"
          cy="200"
          r="4"
          fill="currentColor"
        />

        <circle
          cx="84"
          cy="200"
          r="3"
          fill="currentColor"
          opacity="0.7"
        />
      </motion.g>

      {/* Inner Circle */}

      <circle
        cx="200"
        cy="200"
        r="87"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1"
      />

      {/* Connecting Lines */}

      <motion.path
        d="
          M200 40 V360
          M40 200 H360
        "
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.3"
        initial={{
          pathLength: reduceMotion ? 1 : 0,
        }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 1.2,
          ease,
        }}
      />

      {/* Decorative Diagonal Lines */}

      <path
        d="
          M110 110 L290 290
          M290 110 L110 290
        "
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.12"
        strokeDasharray="4 6"
      />

      {/* Decorative Orbit Points */}

      <circle
        cx="302.5"
        cy="97.5"
        r="3"
        fill="currentColor"
        opacity="0.8"
      />

      <circle
        cx="97.5"
        cy="302.5"
        r="3"
        fill="currentColor"
        opacity="0.8"
      />

      <circle
        cx="97.5"
        cy="97.5"
        r="2"
        fill="currentColor"
        opacity="0.5"
      />

      <circle
        cx="302.5"
        cy="302.5"
        r="2"
        fill="currentColor"
        opacity="0.5"
      />

    </svg>
  );
}

/* =========================================
   CENTER BRAND SYMBOL
========================================= */

function EcosystemCenter({ reduceMotion }) {
  return (
    <div
      className="
        absolute left-1/2 top-1/2
        z-10 w-[33%]
        -translate-x-1/2
        -translate-y-1/2
      "
    >
      <motion.div
        initial={{
          opacity: reduceMotion ? 1 : 0,
          scale: reduceMotion ? 1 : 0.8,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
          ease,
        }}
        className="
          relative isolate
          flex aspect-square
          w-full flex-col
          items-center justify-center
          overflow-hidden
          rounded-full
          border border-[#a98743]
          bg-[#19191f]
          text-center
          shadow-[0_0_40px_rgba(169,135,67,0.18)]
        "
      >

        {/* Inner Decorative Border */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-2
            rounded-full
            border border-[#d8b96c]/15
          "
        />

        {/* Background Glow */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 -z-10
            bg-[radial-gradient(circle,rgba(169,135,67,0.15),transparent_75%)]
          "
        />

        {/* Animated Brand Symbol */}

        <motion.div
          animate={{
            rotate: reduceMotion ? 0 : 360,
          }}
          transition={{
            duration: 30,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "linear",
          }}
        >
          <Asterisk
            aria-hidden="true"
            strokeWidth={1.3}
            className="
              h-7 w-7
              sm:h-10 sm:w-10
              lg:h-12 lg:w-12
              text-[#d8b96c]
            "
          />
        </motion.div>

        {/* Brand Name */}

        <span
          className="
            mt-0.5
            text-[18px] sm:text-[25px]
            lg:text-[30px]
            font-semibold
            tracking-[0.18em]
            text-white
          "
        >
          ZEN
        </span>

        <span
          className="
            mt-0.5
            text-[7px]
            sm:text-[9px]
            lg:text-[10px]
            font-medium uppercase
            tracking-[0.13em]
            text-[#d8b96c]
          "
        >
          Philosophy
        </span>

      </motion.div>
    </div>
  );
}

/* =========================================
   COMPLETE STRATEGY ECOSYSTEM
========================================= */

function StrategyEcosystem({
  activeIndex,
  setActiveIndex,
  reduceMotion,
}) {
  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : 25,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        ease,
      }}
      className="min-w-0 w-full"
    >

      {/* Ecosystem Visual */}

      <div
        className="
          relative isolate mx-auto
          aspect-square w-full
          max-w-[350px]
          sm:max-w-[440px]
          lg:max-w-[480px]
        "
      >

        <OrbitLines reduceMotion={reduceMotion} />

        <EcosystemCenter
          reduceMotion={reduceMotion}
        />

        {philosophies.map((item, index) => (
          <EcosystemNode
            key={item.number}
            item={item}
            index={index}
            isActive={activeIndex === index}
            onSelect={() => setActiveIndex(index)}
            reduceMotion={reduceMotion}
          />
        ))}

      </div>

      {/* Bottom Ecosystem Signature */}

      <div
        className="
          mx-auto mt-4 sm:mt-6
          flex max-w-[440px]
          items-center justify-center
          gap-3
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
            tracking-[0.16em]
            text-[var(--zen-gold)]
          "
        >
          Four Elements. One Purpose.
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
  );
}

/* =========================================
   ACTIVE PHILOSOPHY DETAIL
========================================= */

function PhilosophyDetail({
  activeItem,
  reduceMotion,
}) {
  const Icon = activeItem.icon;

  return (
    <div
      id="philosophy-detail"
      aria-live="polite"
      className="
        relative isolate
        min-h-[175px]
        sm:min-h-[190px]
        overflow-hidden
        rounded-[16px] sm:rounded-[20px]
        border border-[var(--border-color)]
        bg-[var(--surface)]
        p-4 sm:p-6
      "
    >

      {/* Decorative Background Number */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-6 -right-1
          -z-10
          select-none
          text-[110px] sm:text-[130px]
          font-bold leading-none
          text-[var(--zen-gold)]
          opacity-[0.06]
        "
      >
        {activeItem.number}
      </span>

      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={activeItem.number}
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: reduceMotion ? 0 : -10,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.22,
            ease,
          }}
        >

          {/* Card Header */}

          <div
            className="
              flex items-center
              justify-between gap-3
            "
          >
            <div
              className="
                flex items-center gap-3
              "
            >
              <div
                className="
                  flex h-10 w-10
                  sm:h-12 sm:w-12
                  shrink-0 items-center
                  justify-center
                  rounded-xl
                  bg-[var(--zen-gold-soft)]
                "
              >
                <Icon
                  aria-hidden="true"
                  size={23}
                  strokeWidth={1.5}
                  className="text-[var(--zen-gold)]"
                />
              </div>

              <span
                className="
                  text-[10px] sm:text-[11px]
                  font-medium uppercase
                  tracking-[0.15em]
                  text-[var(--zen-gold)]
                "
              >
                {activeItem.number} / Our Approach
              </span>
            </div>

            <ArrowUpRight
              aria-hidden="true"
              size={22}
              strokeWidth={1.4}
              className="
                shrink-0
                text-[var(--zen-gold)]
              "
            />
          </div>

          {/* Active Title */}

          <h3
            className="
              mt-4
              text-[17px] sm:text-[19px]
              lg:text-[21px]
              font-semibold
              leading-snug
              text-[var(--foreground)]
            "
          >
            {activeItem.title}
          </h3>

          {/* Active Description */}

          <p
            className="
              mt-2.5
              text-[13px] sm:text-[14px]
              leading-[1.8]
              text-[var(--muted)]
            "
          >
            {activeItem.description}
          </p>

        </motion.div>
      </AnimatePresence>

    </div>
  );
}

/* =========================================
   MAIN MARKETING PHILOSOPHY SECTION
========================================= */

export default function AboutPhilosophy() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const activeItem = philosophies[activeIndex];

  return (
    <section
      id="marketing-philosophy"
      aria-labelledby="philosophy-heading"
      className="
        zen-section relative
        w-full overflow-hidden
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
            gap-8 sm:gap-12
            lg:grid-cols-[1.05fr_1fr]
            lg:gap-16 xl:gap-20
          "
        >

          {/* =====================================
              LEFT SIDE — PHILOSOPHY CONTENT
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

            {/* Section Eyebrow */}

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
                  tracking-[0.18em]
                  text-[var(--zen-gold)]
                "
              >
                How We Think
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-8
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* Section Heading */}

            <h2
              id="philosophy-heading"
              className="
                text-[22px] sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
              "
            >
              Marketing With Meaning.

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                Growth With Direction.
              </span>
            </h2>

            {/* Philosophy Introduction */}

            <p
              className="
                mt-4 max-w-[540px]
                text-[14px] lg:text-[15px]
                leading-[1.85]
                text-[var(--muted)]
              "
            >
              We believe marketing works better when
              creativity meets a clear business purpose.
              Every decision starts with understanding
              your brand and the people you want to reach.
              This approach guides the digital strategies
              we create at Zen Marketing LLC.
            </p>

            {/* Highlighted Philosophy Statement */}

            <div
              className="
                relative mt-5 sm:mt-6
                flex items-start gap-3
                rounded-r-xl
                border-l-[3px]
                border-[var(--zen-gold)]
                bg-[var(--zen-gold-soft)]
                p-4 sm:p-5
              "
            >
              <Quote
                aria-hidden="true"
                strokeWidth={1.3}
                className="
                  h-6 w-6 shrink-0
                  sm:h-8 sm:w-8
                  text-[var(--zen-gold)]
                "
              />

              <p
                className="
                  text-[13px] sm:text-[14px]
                  italic font-medium
                  leading-[1.8]
                  text-[var(--foreground)]
                "
              >
                Good marketing is not about making
                more noise. It is about making the
                right connections.
              </p>
            </div>

            {/* Desktop Interactive Description */}

            <div className="mt-6 hidden lg:block">
              <PhilosophyDetail
                activeItem={activeItem}
                reduceMotion={reduceMotion}
              />
            </div>

          </motion.div>

          {/* =====================================
              RIGHT SIDE — INTERACTIVE ECOSYSTEM
          ===================================== */}

          <StrategyEcosystem
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            reduceMotion={reduceMotion}
          />

          {/* Mobile and Tablet Description */}

          <div className="lg:hidden">
            <PhilosophyDetail
              activeItem={activeItem}
              reduceMotion={reduceMotion}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
