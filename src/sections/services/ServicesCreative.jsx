
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Asterisk,
  ArrowUpRight,
  PenTool,
  Palette,
  Layers,
  Image,
  LayoutTemplate,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   CREATIVE SERVICES DATA
======================================== */

const services = [
  {
    title: "Logo Design",
    description: "Create a recognizable visual identity.",
    icon: PenTool,
    href: "/services/logo-design",
  },
  {
    title: "Brand Identity",
    description: "Build a consistent brand personality.",
    icon: Palette,
    href: "/services/brand-identity",
  },
  {
    title: "Graphic Design",
    description: "Communicate your ideas through creative visuals.",
    icon: Layers,
    href: "/services/graphic-design",
  },
  {
    title: "Social Media Design",
    description: "Create engaging visuals for digital platforms.",
    icon: Image,
    href: "/services/social-media-design",
  },
  {
    title: "Marketing Materials",
    description: "Bring your brand to every customer touchpoint.",
    icon: LayoutTemplate,
    href: "/services/marketing-materials",
  },
];

const brandColors = [
  "#19191f",
  "#a98743",
  "#d8b96c",
  "#eee8dc",
];

/* ========================================
   CREATIVE BRAND STUDIO ARTWORK
======================================== */

function CreativeStudio({ reduceMotion }) {
  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : -20,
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
        min-w-0 overflow-hidden
        rounded-[18px]
        sm:rounded-[22px]
        border border-[#d8b96c]/25
        bg-[#19191f]
        p-3.5 sm:p-5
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
          absolute left-1/2 top-1/2
          -z-10 h-56 w-56
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#d8b96c]/10
          blur-[70px]
        "
      />

      {/* =====================================
          STUDIO HEADER
      ===================================== */}

      <div
        className="
          flex items-center
          justify-between gap-2
        "
      >
        <div className="flex items-center gap-2">
          <Asterisk
            size={17}
            strokeWidth={1.4}
            aria-hidden="true"
            className="shrink-0 text-[#d8b96c]"
          />

          <span
            className="
              text-[8px] sm:text-[10px]
              font-medium uppercase
              tracking-[0.12em]
              text-[#d8b96c]
            "
          >
            Zen Creative Studio
          </span>
        </div>

        <span
          className="
            whitespace-nowrap
            text-[8px] sm:text-[9px]
            uppercase tracking-wider
            text-[#d8b96c]/80
          "
        >
          Identity / 01
        </span>
      </div>

      {/* =====================================
          BRAND ARTWORK COMPOSITION
      ===================================== */}

      <div
        aria-hidden="true"
        className="
          relative mx-auto
          h-[245px]
          sm:h-[265px]
          w-full max-w-[460px]
        "
      >

        {/* Decorative Circle */}

        <div
          className="
            pointer-events-none
            absolute left-1/2 top-1/2
            h-[210px] w-[210px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            border border-[#d8b96c]/10
          "
        />

        {/* =====================================
            MAIN BRAND IDENTITY BOARD
        ===================================== */}

        <motion.div
          initial={false}
          animate={
            reduceMotion
              ? { y: 0 }
              : { y: [0, -4, 0] }
          }
          transition={{
            duration: 6,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="
            group absolute
            left-[8%] top-[12%]
            z-10
            flex h-[76%] w-[54%]
            max-w-[230px]
            flex-col items-center
            justify-center
            overflow-hidden
            rounded-md
            border border-[#d8b96c]/50
            bg-[#eee8dc]
            px-3 py-4
            text-[#19191f]
            shadow-[0_15px_35px_rgba(0,0,0,0.35)]
          "
        >
          {/* Brand Collection Label */}

          <span
            className="
              absolute left-3 top-3
              text-[6px]
              sm:text-[8px]
              font-medium uppercase
              tracking-wider
              text-[#8b7352]
            "
          >
            The Brand Collection
          </span>

          {/* Decorative Brand Mark */}

          <div
            className="
              relative flex
              h-[65px] w-[65px]
              sm:h-[78px] sm:w-[78px]
              items-center justify-center
              rounded-full
              border border-[#a98743]/40
            "
          >
            <span
              className="
                absolute inset-1.5
                rounded-full
                border border-[#a98743]/20
              "
            />

            <Asterisk
              strokeWidth={1.1}
              className="
                h-[48px] w-[48px]
                sm:h-[57px] sm:w-[57px]
                text-[#a98743]
                transition-transform duration-700
                motion-safe:group-hover:rotate-90
              "
            />
          </div>

          {/* Brand Wordmark */}

          <span
            className="
              mt-3
              font-serif font-medium
              text-[34px]
              sm:text-[42px]
              leading-none
              tracking-[-0.06em]
            "
          >
            forma
            <span className="text-[#a98743]">
              .
            </span>
          </span>

          <span
            className="
              mt-2
              text-center
              text-[6px] sm:text-[8px]
              uppercase
              tracking-[0.18em]
              text-[#8b7352]
            "
          >
            Identity With Purpose
          </span>

          {/* Bottom Decorative Line */}

          <div
            className="
              absolute inset-x-3 bottom-3
              flex items-center gap-2
            "
          >
            <span className="h-px flex-1 bg-[#a98743]/25" />
            <span className="text-[7px] text-[#a98743]">
              01
            </span>
          </div>
        </motion.div>

        {/* =====================================
            FLOATING BUSINESS CARD
        ===================================== */}

        <motion.div
          initial={false}
          animate={
            reduceMotion
              ? { y: 0, rotate: -9 }
              : { y: [0, 4, 0], rotate: -9 }
          }
          transition={{
            duration: 5,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute right-[3%] top-[15%]
            z-20
            flex h-[79px] w-[45%]
            max-w-[175px]
            sm:h-[100px]
            flex-col justify-between
            overflow-hidden
            rounded-md
            border border-[#d8b96c]/50
            bg-[#292932]
            p-2.5 sm:p-3
            shadow-[0_12px_25px_rgba(0,0,0,0.45)]
          "
        >
          <Asterisk
            size={23}
            strokeWidth={1.3}
            className="text-[#d8b96c]"
          />

          <div>
            <span
              className="
                block font-serif
                text-[21px]
                sm:text-[26px]
                leading-none
                text-[#eee8dc]
              "
            >
              forma<span className="text-[#d8b96c]">.</span>
            </span>

            <span
              className="
                mt-1 block
                text-[6px] sm:text-[7px]
                uppercase tracking-wider
                text-[#d8b96c]/80
              "
            >
              Creative Studio
            </span>
          </div>

          {/* Business Card Decoration */}

          <div
            className="
              pointer-events-none
              absolute -bottom-8 -right-8
              h-28 w-28 rounded-full
              border border-[#d8b96c]/15
            "
          />

          <div
            className="
              pointer-events-none
              absolute -bottom-4 -right-4
              h-20 w-20 rounded-full
              border border-[#d8b96c]/10
            "
          />
        </motion.div>

        {/* =====================================
            TYPOGRAPHY SAMPLE
        ===================================== */}

        <motion.div
          initial={false}
          animate={
            reduceMotion
              ? { y: 0 }
              : { y: [0, -3, 0] }
          }
          transition={{
            duration: 7,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute bottom-[12%] right-[5%]
            z-20
            flex h-[76px] w-[30%]
            max-w-[115px]
            sm:h-[90px]
            flex-col justify-center
            rounded-md
            border border-[#d8b96c]/40
            bg-[#f5f0e6]
            p-2.5 sm:p-3
            text-[#19191f]
            shadow-[0_10px_25px_rgba(0,0,0,0.3)]
          "
        >
          <span
            className="
              font-serif
              text-[32px]
              sm:text-[40px]
              leading-none
              tracking-[-0.08em]
            "
          >
            Aa
          </span>

          <span
            className="
              mt-2
              text-[6px]
              sm:text-[8px]
              uppercase tracking-wider
              text-[#a98743]
            "
          >
            Typography
          </span>
        </motion.div>

        {/* =====================================
            BRAND COLOR PALETTE
        ===================================== */}

        <motion.div
          initial={false}
          animate={
            reduceMotion
              ? { y: 0 }
              : { y: [0, 3, 0] }
          }
          transition={{
            duration: 5,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute bottom-[5%] left-[2%]
            z-30
            w-[62%] max-w-[230px]
            rounded-lg
            border border-[#d8b96c]/30
            bg-[#292932]/95
            p-2.5
            shadow-[0_8px_25px_rgba(0,0,0,0.3)]
            backdrop-blur-md
          "
        >
          <span
            className="
              mb-2 block
              text-[7px] sm:text-[8px]
              uppercase tracking-wider
              text-[#d8b96c]
            "
          >
            Brand Color Palette
          </span>

          <div className="grid grid-cols-4 gap-1.5">
            {brandColors.map((color) => (
              <span
                key={color}
                style={{ backgroundColor: color }}
                className="
                  h-5 sm:h-6
                  rounded-sm
                  border border-white/10
                "
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* =====================================
          STUDIO FOOTER
      ===================================== */}

      <div
        className="
          mt-2 flex
          items-center justify-between
          gap-2
          border-t border-[#d8b96c]/15
          pt-3
        "
      >
        <span
          className="
            text-[8px] sm:text-[9px]
            uppercase tracking-wider
            text-[#d8b96c]/70
          "
        >
          Color. Type. Identity.
        </span>

        <span
          className="
            inline-flex items-center gap-1
            text-[8px] sm:text-[9px]
            uppercase tracking-wider
            text-[#d8b96c]
          "
        >
          Brand Concept
          <ArrowUpRight
            size={11}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>
      </div>
    </motion.div>
  );
}

/* ========================================
   CREATIVE SERVICE ROW
======================================== */

function CreativeServiceRow({ item, index }) {
  const Icon = item.icon;

  return (
    <Link
      to={item.href}
      className="
        group flex w-full
        items-center
        gap-3 sm:gap-4
        border-b
        border-[var(--border-color)]
        px-1.5 py-2
        sm:py-2.5
        transition-colors duration-300
        hover:border-[var(--zen-gold)]
        hover:bg-[var(--zen-gold-soft)]
        focus-visible:outline-2
        focus-visible:outline-[var(--zen-gold)]
      "
    >
      {/* Service Number */}

      <span
        aria-hidden="true"
        className="
          shrink-0
          text-[10px] sm:text-xs
          text-[var(--zen-gold)]
        "
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Service Icon */}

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

      {/* Service Content */}

      <div className="min-w-0 flex-1">
        <h3
          className="
            text-[13px]
            sm:text-[14px]
            lg:text-[15px]
            font-medium leading-snug
            transition-colors duration-300
            group-hover:text-[var(--zen-gold)]
          "
        >
          {item.title}
        </h3>

        <span
          className="
            mt-0.5 block
            text-[10px]
            sm:text-[11px]
            leading-[1.5]
            text-[var(--muted)]
          "
        >
          {item.description}
        </span>
      </div>

      {/* Service Arrow */}

      <ArrowUpRight
        size={18}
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
  );
}

/* ========================================
   MAIN CREATIVE & BRANDING SECTION
======================================== */

export default function ServicesCreative() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="creative-branding"
      aria-labelledby="creative-branding-heading"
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
            gap-6 sm:gap-8
            lg:grid-cols-[0.95fr_1.05fr]
            lg:gap-12
          "
        >

          {/* =====================================
              LEFT SIDE — CREATIVE STUDIO
          ===================================== */}

          <CreativeStudio
            reduceMotion={reduceMotion}
          />

          {/* =====================================
              RIGHT SIDE — CREATIVE SERVICES
          ===================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 20,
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
            className="min-w-0"
          >

            {/* Section Eyebrow */}

            <div
              className="
                mb-3 flex items-center gap-2.5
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
                  tracking-[0.18em]
                  text-[var(--zen-gold)]
                "
              >
                Creative & Branding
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
              id="creative-branding-heading"
              className="
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]
                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
              "
            >
              Give Your Brand

              <span
                className="
                  block text-[var(--zen-gold)]
                "
              >
                Its Own Identity.
              </span>
            </h2>

            {/* Section Introduction */}

            <p
              className="
                mt-3 max-w-[540px]
                text-[13px]
                lg:text-[14px]
                leading-[1.75]
                text-[var(--muted)]
              "
            >
              Your brand should reflect what makes
              your business different. We create
              visual identities and marketing materials
              that communicate your values. Our creative
              services help your business maintain a
              recognizable presence across digital
              and print platforms.
            </p>

            {/* =====================================
                CREATIVE SERVICES DIRECTORY
            ===================================== */}

            <div
              className="
                mt-4 sm:mt-5
                border-t
                border-[var(--border-color)]
              "
            >
              {services.map((item, index) => (
                <CreativeServiceRow
                  key={item.title}
                  item={item}
                  index={index}
                />
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
