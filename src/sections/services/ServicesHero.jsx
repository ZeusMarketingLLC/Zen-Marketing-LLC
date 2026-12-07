
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Search,
  CodeXml,
  Palette,
  Asterisk,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   HERO SERVICE CATEGORIES
======================================== */

const categories = [
  {
    title: "Digital Marketing",
    description: "Build visibility. Reach the right audience.",
    icon: Search,
    type: "marketing",
    href: "#digital-marketing",
  },
  {
    title: "Web & Technology",
    description: "Create meaningful digital experiences.",
    icon: CodeXml,
    type: "technology",
    href: "#web-technology",
  },
  {
    title: "Creative & Branding",
    description: "Give your business a recognizable identity.",
    icon: Palette,
    type: "creative",
    href: "#creative-branding",
  },
];

/* ========================================
   DIGITAL MARKETING GRAPHIC
======================================== */

function MarketingGraphic({ reduceMotion }) {
  const bars = [25, 42, 35, 58, 48, 75];

  return (
    <svg
      viewBox="0 0 220 100"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Background Grid */}

      {[20, 40, 60, 80].map((y) => (
        <path
          key={y}
          d={`M15 ${y}H205`}
          stroke="currentColor"
          strokeOpacity="0.08"
        />
      ))}

      {/* Animated Bars */}

      {bars.map((height, index) => (
        <motion.rect
          key={index}
          x={20 + index * 32}
          width="20"
          rx="4"
          initial={{
            height: reduceMotion ? height : 0,
            y: reduceMotion ? 90 - height : 90,
          }}
          animate={{
            height,
            y: 90 - height,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : index * 0.08,
            ease,
          }}
          fill="currentColor"
          fillOpacity={0.2 + index * 0.13}
        />
      ))}

      {/* Growth Line */}

      <motion.path
        d="M30 62L62 44L94 51L126 28L158 38L190 10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{
          pathLength: reduceMotion ? 1 : 0,
        }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 1.2,
          ease,
        }}
      />

      <circle
        cx="190"
        cy="10"
        r="3"
        fill="currentColor"
      />
    </svg>
  );
}

/* ========================================
   WEB & TECHNOLOGY GRAPHIC
======================================== */

function TechnologyGraphic({ reduceMotion }) {
  return (
    <svg
      viewBox="0 0 220 100"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Desktop Browser */}

      <motion.g
        animate={
          reduceMotion
            ? { y: 0 }
            : { y: [0, -3, 0] }
        }
        transition={{
          duration: 5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        <rect
          x="22"
          y="10"
          width="148"
          height="76"
          rx="7"
          fill="var(--surface)"
          stroke="currentColor"
          strokeOpacity="0.65"
        />

        <path
          d="M22 23H170"
          stroke="currentColor"
          strokeOpacity="0.3"
        />

        {[32, 39, 46].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="17"
            r="1.8"
            fill="currentColor"
            opacity="0.7"
          />
        ))}

        {/* Desktop Website Content */}

        <rect
          x="33"
          y="32"
          width="62"
          height="5"
          rx="2"
          fill="currentColor"
          opacity="0.65"
        />

        <rect
          x="33"
          y="43"
          width="45"
          height="3"
          rx="1.5"
          fill="currentColor"
          opacity="0.3"
        />

        <rect
          x="33"
          y="50"
          width="54"
          height="3"
          rx="1.5"
          fill="currentColor"
          opacity="0.3"
        />

        <rect
          x="33"
          y="61"
          width="30"
          height="10"
          rx="5"
          fill="currentColor"
          opacity="0.7"
        />

        <rect
          x="110"
          y="31"
          width="48"
          height="42"
          rx="5"
          fill="currentColor"
          fillOpacity="0.12"
        />

        <path
          d="M119 62L129 45L138 55L146 40L153 62Z"
          fill="currentColor"
          opacity="0.45"
        />
      </motion.g>

      {/* Mobile Device */}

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
          x="155"
          y="28"
          width="42"
          height="66"
          rx="7"
          fill="var(--surface)"
          stroke="currentColor"
        />

        <rect
          x="166"
          y="33"
          width="20"
          height="3"
          rx="1.5"
          fill="currentColor"
          opacity="0.4"
        />

        <rect
          x="162"
          y="42"
          width="28"
          height="20"
          rx="3"
          fill="currentColor"
          opacity="0.2"
        />

        <path
          d="M163 69H188M163 75H183"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <rect
          x="163"
          y="81"
          width="18"
          height="5"
          rx="2.5"
          fill="currentColor"
          opacity="0.7"
        />
      </motion.g>
    </svg>
  );
}

/* ========================================
   CREATIVE & BRANDING GRAPHIC
======================================== */

function CreativeGraphic({ reduceMotion }) {
  return (
    <svg
      viewBox="0 0 220 110"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Brand Color Cards */}

      {[-24, -12, 0, 12, 24].map((rotation, index) => (
        <motion.g
          key={rotation}
          initial={{
            rotate: reduceMotion ? rotation : 0,
            opacity: reduceMotion ? 1 : 0,
          }}
          animate={{
            rotate: rotation,
            opacity: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : index * 0.06,
            ease,
          }}
          style={{
            transformOrigin: "110px 92px",
          }}
        >
          <rect
            x="83"
            y="8"
            width="54"
            height="84"
            rx="7"
            fill="var(--surface)"
            stroke="currentColor"
            strokeOpacity="0.7"
          />

          <rect
            x="90"
            y="15"
            width="40"
            height="46"
            rx="4"
            fill="currentColor"
            fillOpacity={0.15 + index * 0.16}
          />

          <path
            d="M94 71H126M94 78H116"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.5"
          />
        </motion.g>
      ))}

      <circle
        cx="110"
        cy="92"
        r="4"
        fill="currentColor"
      />
    </svg>
  );
}

/* ========================================
   CATEGORY CARD
======================================== */

function CategoryCard({
  item,
  index,
  reduceMotion,
}) {
  const Icon = item.icon;
  const isCreative = item.type === "creative";

  return (
    <motion.a
      href={item.href}
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : 0.15 + index * 0.1,
        ease,
      }}
      className={`
        group relative isolate
        flex min-w-0
        overflow-hidden
        rounded-[16px]
        sm:rounded-[20px]
        border border-[var(--border-color)]
        bg-[var(--surface)]
        p-3 sm:p-4
        transition-colors duration-300
        hover:border-[var(--zen-gold)]
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[var(--zen-gold)]
        ${
          isCreative
            ? `
              col-span-2
              items-center justify-between
              gap-3
            `
            : `
              flex-col
              justify-between
            `
        }
      `}
    >
      {/* Decorative Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-10 -top-10
          -z-10 h-32 w-32
          rounded-full
          bg-[var(--zen-gold-soft)]
          blur-[45px]
        "
      />

      {/* Category Content */}

      <div
        className={
          isCreative
            ? "min-w-0 flex-1"
            : "min-w-0"
        }
      >
        {/* Card Header */}

        <div className="flex items-center justify-between gap-2">
          <span
            className="
              flex h-8 w-8
              shrink-0 items-center
              justify-center rounded-lg
              bg-[var(--zen-gold-soft)]
              text-[var(--zen-gold)]
            "
          >
            <Icon
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>

          {!isCreative && (
            <ArrowUpRight
              size={16}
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
          )}
        </div>

        {/* Category Heading */}

        <h2
          className="
            mt-3
            text-[13px]
            sm:text-[14px]
            lg:text-[15px]
            font-semibold
            leading-snug
            text-[var(--foreground)]
          "
        >
          {item.title}
        </h2>

        {/* Category Description */}

        <span
          className="
            mt-1.5 block
            text-[10px]
            sm:text-[11px]
            lg:text-[12px]
            leading-[1.6]
            text-[var(--muted)]
          "
        >
          {item.description}
        </span>

        {isCreative && (
          <span
            className="
              mt-3 inline-flex
              items-center gap-1.5
              text-[10px]
              sm:text-[11px]
              font-medium
              text-[var(--zen-gold)]
            "
          >
            Discover More
            <ArrowUpRight
              size={13}
              aria-hidden="true"
            />
          </span>
        )}
      </div>

      {/* Category Illustration */}

      <div
        className={`
          text-[var(--zen-gold)]
          transition-transform duration-500
          motion-safe:group-hover:scale-[1.04]
          ${
            isCreative
              ? `
                h-[90px]
                sm:h-[100px]
                w-[42%]
                shrink-0
              `
              : `
                mt-3
                h-[70px]
                sm:h-[80px]
                lg:h-[90px]
                w-full
              `
          }
        `}
      >
        {item.type === "marketing" && (
          <MarketingGraphic
            reduceMotion={reduceMotion}
          />
        )}

        {item.type === "technology" && (
          <TechnologyGraphic
            reduceMotion={reduceMotion}
          />
        )}

        {item.type === "creative" && (
          <CreativeGraphic
            reduceMotion={reduceMotion}
          />
        )}
      </div>
    </motion.a>
  );
}

/* ========================================
   MAIN HERO CONTENT CARD
======================================== */

function HeroContent({ reduceMotion }) {
  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        ease,
      }}
      className="
        relative isolate
        flex min-w-0
        flex-col justify-center
        overflow-hidden
        rounded-[20px]
        sm:rounded-[24px]
        border border-[#d8b96c]/25
        bg-[#19191f]
        p-5 sm:p-7 lg:p-8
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
          bg-size-[28px_28px]
        "
      />

      {/* Gold Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-20 -bottom-20
          -z-10 h-64 w-64
          rounded-full
          bg-[#d8b96c]/10
          blur-[80px]
        "
      />

      {/* Decorative Rings */}

      <svg
        viewBox="0 0 250 250"
        fill="none"
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-20 -bottom-24
          -z-10 h-[250px] w-[250px]
          text-[#d8b96c]
        "
      >
        {[45, 65, 85, 105, 120].map((r) => (
          <circle
            key={r}
            cx="125"
            cy="125"
            r={r}
            stroke="currentColor"
            strokeOpacity="0.09"
          />
        ))}
      </svg>

      {/* Hero Eyebrow */}

      <div className="mb-4 flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="
            h-1.5 w-1.5
            shrink-0 rounded-full
            bg-[#d8b96c]
          "
        />

        <span
          className="
            text-[9px]
            sm:text-[10px]
            font-medium uppercase
            tracking-[0.17em]
            text-[#d8b96c]
          "
        >
          Built for the Digital World
        </span>

        <span
          aria-hidden="true"
          className="h-px w-7 bg-[#d8b96c]/60"
        />
      </div>

      {/* Main Hero Heading */}

      <h1
        id="services-hero-heading"
        className="
          text-[28px]
          sm:text-[34px]
          lg:text-[40px]
          font-semibold
          leading-[1.15]
          tracking-[-0.035em]
          text-white
        "
      >
        <span className="block">
          Think Bigger.
        </span>

        <span className="block text-[#d8b96c]">
          Build Better.
        </span>

        <span className="block">
          Grow Smarter.
        </span>
      </h1>

      {/* Decorative Gold Line */}

      <div
        aria-hidden="true"
        className="
          mt-4
          h-px w-12
          bg-[#d8b96c]
        "
      />

      {/* Hero Description */}

      <p
        className="
          mt-4 max-w-[430px]
          text-[13px]
          lg:text-[14px]
          leading-[1.8]
          text-[#b9b9c4]
        "
      >
        Zen Marketing LLC brings digital marketing
        services and creative technology together.
        We help businesses build stronger digital
        experiences and connect with the right audience.
      </p>

      {/* =====================================
          HERO CTA BUTTONS
      ===================================== */}

      <div
        className="
          mt-5 sm:mt-6
          flex flex-wrap
          items-center
          gap-2 sm:gap-3
        "
      >
        {/* Primary Button */}

        <a
          href="#services-overview"
          className="
            group inline-flex
            min-h-10
            items-center justify-center
            gap-2
            rounded-full
            bg-[#d8b96c]
            px-3.5 py-2.5
            sm:px-4
            text-[11px]
            sm:text-[12px]
            font-semibold
            text-[#19191f]
            transition-colors duration-300
            hover:bg-[#e6ca85]
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#d8b96c]
          "
        >
          Discover Services

          <ArrowRight
            size={14}
            strokeWidth={1.7}
            aria-hidden="true"
            className="
              transition-transform duration-300
              motion-safe:group-hover:translate-x-1
            "
          />
        </a>

        {/* Secondary Button */}

        <Link
          to="/contact"
          className="
            group inline-flex
            min-h-10
            items-center justify-center
            gap-2
            rounded-full
            border border-[#d8b96c]/40
            px-3.5 py-2.5
            sm:px-4
            text-[11px]
            sm:text-[12px]
            font-medium
            text-[#d8b96c]
            transition-colors duration-300
            hover:border-[#d8b96c]
            hover:bg-[#d8b96c]/10
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#d8b96c]
          "
        >
          Contact Us

          <ArrowUpRight
            size={14}
            strokeWidth={1.7}
            aria-hidden="true"
            className="
              transition-transform duration-300
              motion-safe:group-hover:translate-x-0.5
              motion-safe:group-hover:-translate-y-0.5
            "
          />
        </Link>
      </div>
    </motion.div>
  );
}

/* ========================================
   MAIN SERVICES HERO SECTION
======================================== */

export default function ServicesHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services-hero"
      aria-labelledby="services-hero-heading"
      className="
        zen-section relative
        w-full overflow-hidden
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
            BREADCRUMBS
        ===================================== */}

        <motion.nav
          aria-label="Breadcrumb"
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : -8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
          }}
          className="
            mb-4 sm:mb-5
            flex items-center gap-2
            text-[11px]
            sm:text-[12px]
          "
        >
          <Link
            to="/"
            className="
              text-[var(--muted)]
              transition-colors duration-300
              hover:text-[var(--zen-gold)]
              focus-visible:outline-2
              focus-visible:outline-[var(--zen-gold)]
            "
          >
            Home
          </Link>

          <ChevronRight
            size={13}
            aria-hidden="true"
            className="text-[var(--muted)]"
          />

          <span
            aria-current="page"
            className="
              font-medium
              text-[var(--zen-gold)]
            "
          >
            Services
          </span>
        </motion.nav>

        {/* =====================================
            COMPACT PREMIUM BENTO GRID
        ===================================== */}

        <div
          className="
            grid grid-cols-1
            items-stretch
            gap-3 sm:gap-4
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-5
          "
        >
          {/* LEFT SIDE — MAIN HERO CARD */}

          <HeroContent
            reduceMotion={reduceMotion}
          />

          {/* RIGHT SIDE — CATEGORY CARDS */}

          <div
            className="
              grid min-w-0
              grid-cols-2
              gap-3 sm:gap-4
            "
          >
            {categories.map((item, index) => (
              <CategoryCard
                key={item.type}
                item={item}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>

        {/* =====================================
            HERO BOTTOM SIGNATURE
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            delay: reduceMotion ? 0 : 0.45,
            ease,
          }}
          className="
            mt-4 sm:mt-5
            flex items-center
            justify-between gap-3
            border-t
            border-[var(--border-color)]
            pt-3
          "
        >
          <div className="flex items-center gap-2">
            <Asterisk
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
              className="
                shrink-0
                text-[var(--zen-gold)]
              "
            />

            <span
              className="
                text-[9px]
                sm:text-[11px]
                text-[var(--muted)]
              "
            >
              One Agency. Connected Digital Services.
            </span>
          </div>

          <a
            href="#services-overview"
            className="
              group inline-flex
              shrink-0 items-center gap-1.5
              text-[10px]
              sm:text-[11px]
              font-medium
              text-[var(--zen-gold)]
              focus-visible:outline-2
              focus-visible:outline-[var(--zen-gold)]
            "
          >
            Discover More

            <ArrowRight
              size={13}
              aria-hidden="true"
              className="
                transition-transform duration-300
                motion-safe:group-hover:translate-x-1
              "
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
