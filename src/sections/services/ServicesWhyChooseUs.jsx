
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Asterisk,
  Target,
  MessagesSquare,
  ChartNoAxesCombined,
  Layers,
  Handshake,
  ShieldCheck,
  ArrowUpRight,
  Check,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   WHY CHOOSE US DATA
======================================== */

const advantages = [
  {
    title: "Strategies Built for You",
    description:
      "Every strategy reflects your business goals and audience.",
    icon: Target,
  },
  {
    title: "Clear Communication",
    description:
      "Stay informed about your projects and marketing activities.",
    icon: MessagesSquare,
  },
  {
    title: "Performance With Purpose",
    description:
      "We focus on meaningful progress and measurable marketing results.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Connected Digital Expertise",
    description:
      "Marketing and technology services work together under one agency.",
    icon: Layers,
  },
  {
    title: "Long Term Partnerships",
    description:
      "We value lasting relationships built on communication and trust.",
    icon: Handshake,
  },
  {
    title: "Accountability & Transparency",
    description:
      "Understand our work and the reasoning behind each decision.",
    icon: ShieldCheck,
  },
];

/* ========================================
   ADVANTAGE CARD
======================================== */

function AdvantageCard({
  item,
  index,
  reduceMotion,
}) {
  const Icon = item.icon;

  return (
    <motion.article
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
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.06,
        ease,
      }}
      className="
        group relative isolate
        flex min-w-0 flex-col
        overflow-hidden
        rounded-xl
        border border-[var(--border-color)]
        bg-[var(--surface)]
        p-3 sm:p-4
        transition-colors duration-300
        hover:border-[var(--zen-gold)]
      "
    >
      {/* Decorative Hover Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-10 -top-10
          -z-10 h-28 w-28
          rounded-full
          bg-[var(--zen-gold-soft)]
          opacity-0 blur-[35px]
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {/* Card Header */}

      <div className="flex items-center justify-between gap-2">
        <span
          className="
            flex h-8 w-8
            shrink-0 items-center
            justify-center rounded-lg
            bg-[var(--zen-gold-soft)]
            text-[var(--zen-gold)]
            transition-colors duration-300
            group-hover:bg-[var(--zen-gold)]
            group-hover:text-[var(--background)]
          "
        >
          <Icon
            size={17}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>

        <span
          aria-hidden="true"
          className="
            text-[10px]
            font-medium
            text-[var(--zen-gold)]
          "
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Card Content */}

      <h3
        className="
          mt-3
          text-[15px]
          sm:text-[16px]
          lg:text-[17px]
          font-medium
          leading-snug
          transition-colors duration-300
          group-hover:text-[var(--zen-gold)]
        "
      >
        {item.title}
      </h3>

      <span
        className="
          mt-1.5 block
          text-[11px]
          sm:text-[12px]
          leading-[1.65]
          text-[var(--muted)]
        "
      >
        {item.description}
      </span>

      {/* Bottom Hover Accent */}

      <span
        aria-hidden="true"
        className="
          absolute bottom-0 left-0
          h-[2px] w-0
          bg-[var(--zen-gold)]
          transition-all duration-500
          group-hover:w-full
        "
      />
    </motion.article>
  );
}

/* ========================================
   PARTNERSHIP VISUAL
======================================== */

function PartnershipVisual({ reduceMotion }) {
  return (
    <div
      aria-hidden="true"
      className="
        relative mx-auto
        flex h-[135px]
        sm:h-[150px]
        w-full max-w-[260px]
        items-center justify-center
      "
    >
      <div
        className="
          pointer-events-none
          absolute left-1/2 top-1/2
          h-32 w-32
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#d8b96c]/10
          blur-[45px]
        "
      />

      <svg
        viewBox="0 0 260 160"
        fill="none"
        className="h-full w-full text-[#d8b96c]"
      >
        {/* Decorative Rings */}

        {[45, 60, 75].map((radius) => (
          <circle
            key={radius}
            cx="130"
            cy="80"
            r={radius}
            stroke="currentColor"
            strokeOpacity=".08"
          />
        ))}

        <circle
          cx="130"
          cy="80"
          r="69"
          stroke="currentColor"
          strokeOpacity=".15"
          strokeDasharray="3 6"
        />

        {/* Left Connection */}

        <motion.g
          animate={
            reduceMotion
              ? { x: 0 }
              : { x: [0, 4, 0] }
          }
          transition={{
            duration: 5,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <rect
            x="48"
            y="35"
            width="90"
            height="90"
            rx="25"
            transform="rotate(-28 93 80)"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity=".8"
            fill="#d8b96c"
            fillOpacity=".025"
          />

          <rect
            x="59"
            y="46"
            width="68"
            height="68"
            rx="19"
            transform="rotate(-28 93 80)"
            stroke="currentColor"
            strokeOpacity=".25"
          />
        </motion.g>

        {/* Right Connection */}

        <motion.g
          animate={
            reduceMotion
              ? { x: 0 }
              : { x: [0, -4, 0] }
          }
          transition={{
            duration: 5,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <rect
            x="122"
            y="35"
            width="90"
            height="90"
            rx="25"
            transform="rotate(28 167 80)"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity=".8"
            fill="#d8b96c"
            fillOpacity=".025"
          />

          <rect
            x="133"
            y="46"
            width="68"
            height="68"
            rx="19"
            transform="rotate(28 167 80)"
            stroke="currentColor"
            strokeOpacity=".25"
          />
        </motion.g>

        {/* Connection Points */}

        <circle
          cx="44"
          cy="80"
          r="3"
          fill="currentColor"
          opacity=".7"
        />

        <circle
          cx="216"
          cy="80"
          r="3"
          fill="currentColor"
          opacity=".7"
        />
      </svg>

      {/* Center Icon */}

      <div
        className="
          absolute left-1/2 top-1/2
          flex h-12 w-12
          -translate-x-1/2
          -translate-y-1/2
          items-center justify-center
          rounded-full
          border border-[#d8b96c]/50
          bg-[#19191f]
          shadow-[0_0_25px_rgba(216,185,108,0.15)]
        "
      >
        <Handshake
          size={25}
          strokeWidth={1.3}
          className="text-[#d8b96c]"
        />
      </div>
    </div>
  );
}

/* ========================================
   FEATURED PARTNERSHIP PANEL
======================================== */

function PartnershipPanel({ reduceMotion }) {
  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : -15,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        ease,
      }}
      className="
        relative isolate
        flex min-w-0 flex-col
        justify-center
        overflow-hidden
        rounded-[18px]
        sm:rounded-[22px]
        border border-[#d8b96c]/25
        bg-[#19191f]
        p-4 sm:p-5
        text-white
      "
    >
      {/* Background Grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          opacity-[0.035]
          bg-[linear-gradient(to_right,#d8b96c_1px,transparent_1px),linear-gradient(to_bottom,#d8b96c_1px,transparent_1px)]
          bg-size-[25px_25px]
        "
      />

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-16 -top-16
          -z-10 h-52 w-52
          rounded-full
          bg-[#d8b96c]/10
          blur-[70px]
        "
      />

      {/* Panel Header */}

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Asterisk
            size={17}
            strokeWidth={1.4}
            aria-hidden="true"
            className="text-[#d8b96c]"
          />

          <span
            className="
              text-[9px] sm:text-[10px]
              font-medium uppercase
              tracking-[0.12em]
              text-[#d8b96c]
            "
          >
            The Zen Difference
          </span>
        </div>

        <span
          className="
            text-[8px] sm:text-[9px]
            uppercase tracking-wider
            text-[#d8b96c]/70
          "
        >
          Our Commitment
        </span>
      </div>

      {/* Partnership Graphic */}

      <PartnershipVisual reduceMotion={reduceMotion} />

      {/* Panel Heading */}

      <h3
        className="
          text-[15px]
          sm:text-[16px]
          lg:text-[17px]
          font-semibold
          leading-[1.4]
          text-white
        "
      >
        Your Goals.
        <span className="block text-[#d8b96c]">
          Our Commitment.
        </span>
      </h3>

      <p
        className="
          mt-2
          max-w-[330px]
          text-[13px]
          lg:text-[14px]
          leading-[1.75]
          text-[#b9b9c4]
        "
      >
        We bring marketing and technology together
        with a clear focus on your business goals.
        Our approach values communication and
        meaningful progress at every stage.
      </p>

      {/* Commitment Points */}

      <div className="mt-3 space-y-2">
        {[
          "Clear strategies",
          "Consistent communication",
          "Dedicated project support",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2"
          >
            <span
              className="
                flex h-4 w-4
                shrink-0 items-center
                justify-center rounded-full
                bg-[#d8b96c]/15
                text-[#d8b96c]
              "
            >
              <Check
                size={10}
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>

            <span className="text-[11px] text-[#b9b9c4]">
              {item}
            </span>
          </div>
        ))}
      </div>

      {/* Contact Link */}

      <div
        className="
          mt-4
          border-t border-[#d8b96c]/15
          pt-3
        "
      >
        <Link
          to="/contact"
          className="
            group flex items-center
            justify-between gap-3
            rounded-lg
            text-[#d8b96c]
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-[#d8b96c]
          "
        >
          <span
            className="
              text-[12px]
              font-medium
              transition-colors duration-300
              group-hover:text-white
            "
          >
            Work With Us
          </span>

          <span
            className="
              flex h-8 w-8
              shrink-0 items-center
              justify-center rounded-full
              border border-[#d8b96c]/30
              bg-[#d8b96c]/10
              transition-colors duration-300
              group-hover:bg-[#d8b96c]
              group-hover:text-[#19191f]
            "
          >
            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
              className="
                transition-transform duration-300
                motion-safe:group-hover:translate-x-0.5
                motion-safe:group-hover:-translate-y-0.5
              "
            />
          </span>
        </Link>
      </div>
    </motion.div>
  );
}

/* ========================================
   MAIN WHY CHOOSE US SECTION
======================================== */

export default function ServicesWhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services-why-choose-us"
      aria-labelledby="services-why-heading"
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
        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <motion.header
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
            duration: reduceMotion ? 0 : 0.6,
            ease,
          }}
          className="
            mb-5 sm:mb-6
            grid grid-cols-1
            items-end gap-3
            lg:grid-cols-[1.1fr_0.9fr]
            lg:gap-10
          "
        >
          <div>
            {/* Section Eyebrow */}

            <div className="mb-3 flex items-center gap-2.5">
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
                  tracking-[0.18em]
                  text-[var(--zen-gold)]
                "
              >
                Why Choose Us
              </span>

              <span
                aria-hidden="true"
                className="h-px w-8 bg-[var(--zen-gold)]"
              />
            </div>

            {/* Section Heading */}

            <h2
              id="services-why-heading"
              className="
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]
                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
              "
            >
              More Than an Agency.

              <span className="block text-[var(--zen-gold)]">
                A Partner in Your Growth.
              </span>
            </h2>
          </div>

          {/* Section Description */}

          <p
            className="
              max-w-[480px]
              text-[13px]
              lg:text-[14px]
              leading-[1.75]
              text-[var(--muted)]
              lg:border-l
              lg:border-[var(--border-color)]
              lg:pl-6
            "
          >
            Choosing a digital marketing partner
            goes beyond selecting a list of services.
            Zen Marketing LLC brings connected expertise
            and clear communication to every business
            relationship.
          </p>
        </motion.header>

        {/* =====================================
            PARTNERSHIP & ADVANTAGES GRID
        ===================================== */}

        <div
          className="
            grid grid-cols-1
            items-stretch
            gap-4 sm:gap-5
            lg:grid-cols-[0.85fr_1.15fr]
            lg:gap-6
          "
        >
          {/* LEFT SIDE */}

          <PartnershipPanel
            reduceMotion={reduceMotion}
          />

          {/* RIGHT SIDE */}

          <div
            className="
              grid min-w-0
              grid-cols-2
              gap-2.5 sm:gap-3
            "
          >
            {advantages.map((item, index) => (
              <AdvantageCard
                key={item.title}
                item={item}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
