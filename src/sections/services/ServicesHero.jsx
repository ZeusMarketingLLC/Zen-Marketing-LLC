
import { Link } from "react-router-dom";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Asterisk,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  ChevronRight,
  ChartNoAxesCombined,
  CodeXml,
  Palette,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   DIGITAL MARKETING GRAPHIC
========================================= */

function MarketingGraphic({ reduceMotion }) {
  const bars = [25, 35, 31, 46, 52, 45, 60, 71];

  return (
    <svg
      viewBox="0 0 240 100"
      fill="none"
      aria-hidden="true"
      className="
        h-[90px] w-full
        sm:h-[110px]
        text-[var(--zen-gold)]
      "
    >

      {/* Background Grid */}

      {[20, 40, 60, 80].map((y) => (
        <path
          key={y}
          d={`M0 ${y} H240`}
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeDasharray="3 5"
        />
      ))}

      {/* Animated Graph Bars */}

      {bars.map((height, index) => (
        <motion.rect
          key={index}
          x={index * 30 + 5}
          width="19"
          rx="4"
          fill="currentColor"
          fillOpacity={0.2 + index * 0.1}
          initial={{
            height: reduceMotion ? height : 0,
            y: reduceMotion ? 95 - height : 95,
          }}
          whileInView={{
            height,
            y: 95 - height,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : index * 0.08,
            ease,
          }}
        />
      ))}

      {/* Animated Graph Line */}

      <motion.path
        d="
          M14 60
          L44 50
          L74 54
          L104 39
          L134 33
          L164 40
          L194 25
          L224 14
        "
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{
          pathLength: reduceMotion ? 1 : 0,
        }}
        whileInView={{
          pathLength: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 1.6,
          ease,
        }}
      />

      {/* Graph End Point */}

      <motion.circle
        cx="224"
        cy="14"
        r="4"
        fill="currentColor"
        animate={{
          opacity: reduceMotion ? 1 : [1, 0.4, 1],
        }}
        transition={{
          duration: 2.5,
          repeat: reduceMotion ? 0 : Infinity,
        }}
      />

    </svg>
  );
}

/* =========================================
   WEBSITE AND MOBILE GRAPHIC
========================================= */

function TechnologyGraphic({ reduceMotion }) {
  return (
    <svg
      viewBox="0 0 240 115"
      fill="none"
      aria-hidden="true"
      className="
        h-[90px] w-full
        sm:h-[110px]
        text-[var(--zen-gold)]
      "
    >

      {/* Desktop Website Mockup */}

      <motion.g
        animate={{
          y: reduceMotion ? 0 : [0, -3, 0],
        }}
        transition={{
          duration: 5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >

        {/* Desktop Window */}

        <rect
          x="15"
          y="7"
          width="171"
          height="87"
          rx="8"
          fill="var(--surface)"
          stroke="currentColor"
          strokeOpacity="0.6"
        />

        {/* Browser Navigation */}

        <path
          d="M15 23H186"
          stroke="currentColor"
          strokeOpacity="0.3"
        />

        {[25, 33, 41].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="15"
            r="2"
            fill="currentColor"
            opacity="0.7"
          />
        ))}

        {/* Browser Address Bar */}

        <rect
          x="58"
          y="12"
          width="88"
          height="6"
          rx="3"
          fill="currentColor"
          opacity="0.15"
        />

        {/* Website Hero Image */}

        <rect
          x="25"
          y="33"
          width="70"
          height="47"
          rx="5"
          fill="currentColor"
          opacity="0.15"
        />

        {/* Code Symbol */}

        <path
          d="
            M51 49 L43 56 L51 63
            M69 49 L77 56 L69 63
            M63 46 L57 66
          "
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Website Content Lines */}

        <rect
          x="105"
          y="35"
          width="60"
          height="7"
          rx="2"
          fill="currentColor"
          opacity="0.55"
        />

        {[49, 56, 63].map((y) => (
          <rect
            key={y}
            x="105"
            y={y}
            width="63"
            height="3"
            rx="1.5"
            fill="currentColor"
            opacity="0.25"
          />
        ))}

        <rect
          x="105"
          y="71"
          width="34"
          height="9"
          rx="4.5"
          fill="currentColor"
          opacity="0.8"
        />

      </motion.g>

      {/* Mobile Website Mockup */}

      <motion.g
        animate={{
          y: reduceMotion ? 0 : [0, 3, 0],
        }}
        transition={{
          duration: 4,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        <rect
          x="171"
          y="27"
          width="45"
          height="79"
          rx="9"
          fill="#19191f"
          stroke="currentColor"
          strokeWidth="1.3"
        />

        <rect
          x="184"
          y="32"
          width="19"
          height="3"
          rx="1.5"
          fill="currentColor"
          opacity="0.6"
        />

        <rect
          x="177"
          y="42"
          width="33"
          height="24"
          rx="3"
          fill="#d8b96c"
          opacity="0.65"
        />

        {[73, 80, 87].map((y) => (
          <rect
            key={y}
            x="178"
            y={y}
            width="30"
            height="3"
            rx="1.5"
            fill="#d8b96c"
            opacity="0.5"
          />
        ))}

        <rect
          x="187"
          y="98"
          width="13"
          height="2"
          rx="1"
          fill="#d8b96c"
        />

      </motion.g>

    </svg>
  );
}

/* =========================================
   CREATIVE BRANDING GRAPHIC
========================================= */

function CreativeGraphic({ reduceMotion }) {
  return (
    <svg
      viewBox="0 0 180 140"
      aria-hidden="true"
      fill="none"
      className="
        h-[105px] w-[130px]
        sm:h-[135px] sm:w-[175px]
        text-[var(--zen-gold)]
      "
    >

      {/* Background Circles */}

      {[43, 57, 68].map((radius) => (
        <circle
          key={radius}
          cx="90"
          cy="70"
          r={radius}
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeDasharray="4 5"
        />
      ))}

      {/* Animated Creative Cards */}

      {[0, 1, 2, 3, 4, 5].map((item) => (
        <motion.g
          key={item}
          initial={{
            rotate: reduceMotion ? item * 15 - 37.5 : 0,
          }}
          whileInView={{
            rotate: item * 15 - 37.5,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 1,
            delay: reduceMotion ? 0 : item * 0.08,
            ease,
          }}
          style={{
            transformOrigin: "90px 70px",
          }}
        >
          <rect
            x="65"
            y="17"
            width="50"
            height="106"
            rx="8"
            fill="currentColor"
            fillOpacity={0.07 + item * 0.035}
            stroke="currentColor"
            strokeOpacity="0.5"
          />

          <rect
            x="73"
            y="27"
            width="34"
            height="21"
            rx="4"
            fill="currentColor"
            opacity={0.12 + item * 0.08}
          />

          <path
            d="M74 100H106 M74 107H96"
            stroke="currentColor"
            strokeOpacity="0.4"
          />

        </motion.g>
      ))}

      {/* Central Brand Symbol */}

      <circle
        cx="90"
        cy="70"
        r="21"
        fill="#19191f"
        stroke="currentColor"
        strokeWidth="1.2"
      />

      <motion.g
        animate={{
          rotate: reduceMotion ? 0 : 360,
        }}
        transition={{
          duration: 25,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        style={{
          transformOrigin: "90px 70px",
        }}
      >
        <path
          d="
            M90 57V83
            M77 70H103
            M81 61L99 79
            M99 61L81 79
          "
          stroke="#d8b96c"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </motion.g>

    </svg>
  );
}

/* =========================================
   SERVICE CATEGORY DATA
========================================= */

const categories = [
  {
    id: "marketing",
    title: "Digital Marketing",
    description: "SEO · PPC · Social Media",
    icon: ChartNoAxesCombined,
    graphic: MarketingGraphic,
    href: "#digital-marketing",
  },
  {
    id: "technology",
    title: "Web & Technology",
    description: "Websites · Apps · Technology",
    icon: CodeXml,
    graphic: TechnologyGraphic,
    href: "#web-technology",
  },
  {
    id: "creative",
    title: "Creative & Branding",
    description: "Visual Identity · Graphics · Creative Content",
    icon: Palette,
    graphic: CreativeGraphic,
    href: "#creative-branding",
  },
];

/* =========================================
   SERVICE CATEGORY BENTO CARD
========================================= */

function ServiceCard({
  item,
  index,
  reduceMotion,
}) {
  const Icon = item.icon;
  const Graphic = item.graphic;

  const isWide = item.id === "creative";

  return (
    <motion.a
      href={item.href}
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 22,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : 0.15 + index * 0.1,
        ease,
      }}
      className={`
        group relative isolate
        flex min-w-0 cursor-pointer
        overflow-hidden rounded-[18px]
        sm:rounded-[22px]
        border border-[var(--border-color)]
        bg-[var(--surface)]
        p-4 sm:p-5 lg:p-6
        transition-[border-color,box-shadow,translate]
        duration-300
        hover:border-[var(--zen-gold)]
        hover:shadow-lg
        motion-safe:hover:-translate-y-1
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[var(--zen-gold)]
        ${
          isWide
            ? `
              col-span-2
              items-center justify-between
              gap-3 sm:gap-5
            `
            : `
              col-span-1
              flex-col justify-between
              gap-3
            `
        }
      `}
    >

      {/* Decorative Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-16 -top-16
          -z-10 h-40 w-40
          rounded-full
          bg-[var(--zen-gold-soft)]
          blur-[50px]
          opacity-0
          transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* Category Text and Icon */}

      <div className="min-w-0 flex-1">

        <div
          className="
            flex items-center
            justify-between gap-2
          "
        >
          <div
            className="
              flex h-9 w-9
              sm:h-11 sm:w-11
              lg:h-12 lg:w-12
              shrink-0 items-center
              justify-center
              rounded-xl
              border border-[var(--zen-gold)]/20
              bg-[var(--zen-gold-soft)]
              text-[var(--zen-gold)]
            "
          >
            <Icon
              aria-hidden="true"
              strokeWidth={1.5}
              className="
                h-5 w-5
                sm:h-6 sm:w-6
              "
            />
          </div>

          {!isWide && (
            <ArrowUpRight
              aria-hidden="true"
              size={19}
              strokeWidth={1.5}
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
            mt-3 sm:mt-4
            text-[14px]
            sm:text-[17px]
            lg:text-[19px]
            font-semibold
            leading-[1.35]
            text-[var(--foreground)]
          "
        >
          {item.title}
        </h2>

        {/* Category Description */}

        <p
          className="
            mt-2
            text-[10px]
            sm:text-[12px]
            leading-[1.7]
            text-[var(--muted)]
          "
        >
          {item.description}
        </p>

      </div>

      {/* Animated Category Illustration */}

      <div
        className={`
          min-w-0
          ${
            isWide
              ? "flex shrink-0 items-center gap-2"
              : "w-full"
          }
        `}
      >
        <Graphic reduceMotion={reduceMotion} />

        {isWide && (
          <ArrowUpRight
            aria-hidden="true"
            size={22}
            strokeWidth={1.5}
            className="
              hidden sm:block
              shrink-0
              text-[var(--zen-gold)]
              transition-transform duration-300
              motion-safe:group-hover:translate-x-0.5
              motion-safe:group-hover:-translate-y-0.5
            "
          />
        )}

      </div>

    </motion.a>
  );
}

/* =========================================
   MAIN HERO FEATURE CARD
========================================= */

function HeroFeature({ reduceMotion }) {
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
        duration: reduceMotion ? 0 : 0.8,
        ease,
      }}
      className="
        group relative isolate
        flex h-full min-w-0
        flex-col justify-center
        overflow-hidden
        rounded-[20px]
        sm:rounded-[26px]
        lg:rounded-[30px]
        border border-[#d8b96c]/30
        bg-[#19191f]
        px-5 py-8
        sm:px-8 sm:py-10
        lg:px-10 lg:py-12
        xl:px-12
        text-white
      "
    >

      {/* =====================================
          BACKGROUND DECORATIONS
      ===================================== */}

      {/* Grid Pattern */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          opacity-[0.035]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-size-[35px_35px]
        "
      />

      {/* Gold Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-28 -top-28
          -z-10
          h-[360px] w-[360px]
          rounded-full
          bg-[#d8b96c]/10
          blur-[100px]
        "
      />

      {/* Decorative Concentric Circles */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-28 -right-28
          -z-10
          h-[350px] w-[350px]
          sm:h-[440px] sm:w-[440px]
        "
      >
        {[0, 1, 2, 3, 4, 5].map((ring) => (
          <span
            key={ring}
            style={{
              inset: `${ring * 24}px`,
            }}
            className="
              absolute rounded-full
              border border-[#d8b96c]/10
            "
          />
        ))}
      </div>

      {/* =====================================
          FEATURE CARD HEADER
      ===================================== */}

      <div
        className="
          flex items-center
          justify-between gap-4
        "
      >
        <div
          className="
            flex items-center gap-2
          "
        >
          <span
            aria-hidden="true"
            className="
              h-2 w-2 shrink-0
              rounded-full
              bg-[#d8b96c]
            "
          />

          <span
            className="
              text-[9px] sm:text-[11px]
              lg:text-xs
              font-medium uppercase
              tracking-[0.15em]
              text-[#d8b96c]
            "
          >
            Built for the Digital World
          </span>
        </div>

        {/* Brand Symbol */}

        <motion.div
          animate={{
            rotate: reduceMotion ? 0 : 360,
          }}
          transition={{
            duration: 35,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "linear",
          }}
        >
          <Asterisk
            aria-hidden="true"
            strokeWidth={1.2}
            className="
              h-7 w-7
              sm:h-9 sm:w-9
              lg:h-12 lg:w-12
              text-[#d8b96c]
            "
          />
        </motion.div>

      </div>

      {/* =====================================
          MAIN HERO CONTENT
      ===================================== */}

      <div className="relative mt-7 sm:mt-9 lg:mt-12">

        {/* Main SEO Heading */}

        <motion.h1
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.15,
            ease,
          }}
          className="
            text-[30px]
            min-[380px]:text-[34px]
            sm:text-[42px]
            lg:text-[46px]
            xl:text-[52px]
            font-semibold
            leading-[1.15]
            tracking-[-0.035em]
            text-white
          "
        >
          Think Bigger.

          <span
            className="
              mt-1 block
              text-[#d8b96c]
            "
          >
            Build Better.
          </span>

          <span className="mt-1 block">
            Grow Smarter.
          </span>

        </motion.h1>

        {/* Hero Introduction */}

        <motion.p
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.25,
            ease,
          }}
          className="
            mt-5 sm:mt-6
            max-w-[520px]
            text-[14px]
            lg:text-[15px]
            leading-[1.85]
            text-[#b9b9c4]
          "
        >
          Zen Marketing LLC brings professional digital
          marketing services and creative technology
          together. From search engine optimization to
          website development, we help businesses build
          a stronger digital presence with clear goals
          and thoughtful strategies.
        </motion.p>

        {/* =====================================
            HERO CTA BUTTONS
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.35,
            ease,
          }}
          className="
            mt-6 sm:mt-8
            flex flex-wrap
            items-center gap-3
          "
        >

          {/* Discover Services */}

          <a
            href="#services-overview"
            className="
              group/primary
              inline-flex items-center
              justify-center gap-2.5
              rounded-full
              border border-[#d8b96c]
              bg-[#d8b96c]
              px-4 py-3
              sm:px-5 sm:py-3.5
              text-[12px] sm:text-[14px]
              font-medium
              text-[#19191f]
              transition-all duration-300
              hover:bg-[#e8ce91]
              motion-safe:hover:-translate-y-1
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#d8b96c]
            "
          >
            Discover Services

            <ArrowDownRight
              aria-hidden="true"
              size={18}
              strokeWidth={1.6}
              className="
                shrink-0
                transition-transform duration-300
                motion-safe:group-hover/primary:translate-x-0.5
                motion-safe:group-hover/primary:translate-y-0.5
              "
            />

          </a>

          {/* Contact Button */}

          <Link
            to="/contact"
            className="
              group/contact
              inline-flex items-center
              justify-center gap-2.5
              rounded-full
              border border-[#d8b96c]/50
              bg-transparent
              px-4 py-3
              sm:px-5 sm:py-3.5
              text-[12px] sm:text-[14px]
              font-medium
              text-[#d8b96c]
              transition-all duration-300
              hover:border-[#d8b96c]
              hover:bg-[#d8b96c]/10
              motion-safe:hover:-translate-y-1
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#d8b96c]
            "
          >
            Contact Us

            <ArrowUpRight
              aria-hidden="true"
              size={18}
              strokeWidth={1.6}
              className="
                shrink-0
                transition-transform duration-300
                motion-safe:group-hover/contact:translate-x-0.5
                motion-safe:group-hover/contact:-translate-y-0.5
              "
            />

          </Link>

        </motion.div>

      </div>

      {/* =====================================
          FEATURE CARD SIGNATURE
      ===================================== */}

      <div
        className="
          mt-8 sm:mt-10 lg:mt-12
          flex items-center
          gap-3
          border-t border-[#d8b96c]/20
          pt-5 sm:pt-6
        "
      >
        <Asterisk
          aria-hidden="true"
          size={16}
          strokeWidth={1.5}
          className="shrink-0 text-[#d8b96c]"
        />

        <span
          className="
            text-[9px]
            sm:text-[11px]
            font-medium uppercase
            tracking-[0.12em]
            text-[#d8b96c]/90
          "
        >
          Strategy. Creativity. Technology.
        </span>

      </div>

    </motion.div>
  );
}

/* =========================================
   MAIN SERVICES HERO SECTION
========================================= */

export default function ServicesHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services-hero"
      className="
        zen-section
        relative w-full overflow-hidden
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
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="mb-5 sm:mb-6 lg:mb-7"
        >
          <ol
            className="
              flex items-center
              gap-2
              text-[12px]
              sm:text-[13px]
            "
          >
            <li>
              <Link
                to="/"
                className="
                  text-[var(--muted)]
                  transition-colors duration-300
                  hover:text-[var(--zen-gold)]
                "
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight
                size={13}
                strokeWidth={1.5}
                className="text-[var(--muted)]"
              />
            </li>

            <li
              aria-current="page"
              className="
                font-medium
                text-[var(--zen-gold)]
              "
            >
              Services
            </li>

          </ol>
        </motion.nav>

        {/* =====================================
            MAIN BENTO GRID
        ===================================== */}

        <div
          className="
            grid grid-cols-1
            items-stretch
            gap-3 sm:gap-4
            lg:grid-cols-[1.1fr_0.9fr]
            lg:gap-5
          "
        >

          {/* Main Feature Card */}

          <HeroFeature
            reduceMotion={reduceMotion}
          />

          {/* Service Category Grid */}

          <div
            className="
              grid min-w-0
              grid-cols-2
              gap-3 sm:gap-4
              lg:gap-5
            "
          >
            {categories.map((item, index) => (
              <ServiceCard
                key={item.id}
                item={item}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

        </div>

        {/* =====================================
            BOTTOM HERO SIGNATURE
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.5,
            ease,
          }}
          className="
            mt-5 sm:mt-7
            flex flex-wrap
            items-center justify-between
            gap-3
          "
        >
          <div
            className="
              flex items-center
              gap-2
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-6 sm:w-10
                bg-[var(--zen-gold)]
              "
            />

            <span
              className="
                text-[9px]
                sm:text-[11px]
                font-medium uppercase
                tracking-[0.12em]
                text-[var(--zen-gold)]
              "
            >
              One Agency. Connected Digital Services.
            </span>
          </div>

          <a
            href="#services-overview"
            className="
              group/scroll
              flex items-center gap-2
              text-[11px] sm:text-[13px]
              text-[var(--muted)]
              transition-colors duration-300
              hover:text-[var(--zen-gold)]
            "
          >
            Discover More

            <ArrowRight
              aria-hidden="true"
              size={16}
              strokeWidth={1.5}
              className="
                text-[var(--zen-gold)]
                transition-transform duration-300
                motion-safe:group-hover/scroll:translate-x-1
              "
            />
          </a>

        </motion.div>

      </div>
    </section>
  );
}
