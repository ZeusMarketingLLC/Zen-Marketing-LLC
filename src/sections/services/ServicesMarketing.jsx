
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Search,
  MapPin,
  MousePointerClick,
  Megaphone,
  Share2,
  Store,
  Asterisk,
  ArrowUpRight,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   DIGITAL MARKETING SERVICES
======================================== */

const services = [
  {
    title: "Search Engine Optimization",
    description:
      "Build organic visibility and connect with customers searching for your services. Our SEO strategies focus on website performance and relevant search opportunities.",
    icon: Search,
    href: "/services/search-engine-optimization",
  },
  {
    title: "Local SEO",
    description:
      "Strengthen your local search presence and reach customers within your service areas. We help businesses become easier to discover in relevant local searches.",
    icon: MapPin,
    href: "/services/local-seo",
  },
  {
    title: "Google Ads Management",
    description:
      "Reach potential customers through carefully managed paid search campaigns. We focus on relevant keywords and meaningful actions that support your business goals.",
    icon: MousePointerClick,
    href: "/services/google-ads-management",
  },
  {
    title: "Meta Ads Management",
    description:
      "Connect with relevant audiences across Facebook and Instagram. We create targeted advertising campaigns that reflect your brand and marketing objectives.",
    icon: Megaphone,
    href: "/services/meta-ads-management",
  },
  {
    title: "Social Media Marketing",
    description:
      "Build a recognizable brand through relevant content and consistent communication. Our social media strategies help your business develop stronger audience connections.",
    icon: Share2,
    href: "/services/social-media-marketing",
  },
  {
    title: "Google Business Profile Management",
    description:
      "Maintain accurate business information and support local customer discovery. We manage profile content and updates to strengthen your business presence on Google.",
    icon: Store,
    href: "/services/google-business-profile-management",
  },
];

/* ========================================
   COMPACT SERVICE ROW
======================================== */

function ServiceRow({
  item,
  index,
  isActive,
  onSelect,
}) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      aria-controls="marketing-service-spotlight"
      className={`
        group relative
        flex w-full cursor-pointer
        items-center
        gap-3 sm:gap-4
        border-b
        px-1.5 py-2.5
        sm:py-3
        text-left
        transition-colors duration-300
        focus-visible:outline-2
        focus-visible:outline-[var(--zen-gold)]
        ${
          isActive
            ? `
              border-[var(--zen-gold)]
              bg-[var(--zen-gold-soft)]
            `
            : `
              border-[var(--border-color)]
              hover:border-[var(--zen-gold)]
              hover:bg-[var(--zen-gold-soft)]
            `
        }
      `}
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
        className={`
          flex h-8 w-8
          shrink-0 items-center
          justify-center rounded-lg
          transition-colors duration-300
          ${
            isActive
              ? `
                bg-[var(--zen-gold)]
                text-[var(--background)]
              `
              : `
                bg-[var(--zen-gold-soft)]
                text-[var(--zen-gold)]
              `
          }
        `}
      >
        <Icon
          size={17}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </span>

      {/* Service Title */}

      <span
        className={`
          min-w-0 flex-1
          text-[13px]
          sm:text-[14px]
          lg:text-[15px]
          font-medium leading-snug
          transition-colors duration-300
          ${
            isActive
              ? "text-[var(--zen-gold)]"
              : "text-[var(--foreground)]"
          }
        `}
      >
        {item.title}
      </span>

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
    </button>
  );
}

/* ========================================
   COMPACT ANIMATED GOLD SCULPTURE
======================================== */

function ServiceSculpture({
  activeItem,
  reduceMotion,
}) {
  const Icon = activeItem.icon;

  return (
    <div
      aria-hidden="true"
      className="
        relative isolate
        mx-auto flex
        h-[145px]
        sm:h-[160px]
        lg:h-[175px]
        w-full max-w-[280px]
        items-center justify-center
      "
    >
      {/* Background Glow */}

      <div
        className="
          pointer-events-none
          absolute left-1/2 top-1/2
          -z-10 h-32 w-32
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#d8b96c]/10
          blur-[45px]
        "
      />

      {/* Animated Sculpture */}

      <svg
        viewBox="0 0 280 220"
        fill="none"
        className="
          absolute inset-0
          h-full w-full
          text-[#d8b96c]
        "
      >
        <circle
          cx="140"
          cy="110"
          r="100"
          stroke="currentColor"
          strokeOpacity="0.08"
        />

        <circle
          cx="140"
          cy="110"
          r="94"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeDasharray="3 7"
        />

        <motion.g
          animate={{
            rotate: reduceMotion ? 0 : 360,
          }}
          transition={{
            duration: 55,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "linear",
          }}
          style={{
            transformOrigin: "140px 110px",
          }}
        >
          {Array.from({ length: 24 }).map((_, index) => (
            <ellipse
              key={index}
              cx="140"
              cy="110"
              rx="93"
              ry={27 + index * 2.1}
              transform={`rotate(${index * 7.5} 140 110)`}
              stroke="currentColor"
              strokeWidth="0.65"
              strokeOpacity={0.2 + index * 0.022}
            />
          ))}

          {/* Orbit Points */}

          <circle
            cx="140"
            cy="17"
            r="2.5"
            fill="currentColor"
          />

          <circle
            cx="233"
            cy="110"
            r="2"
            fill="currentColor"
            opacity="0.7"
          />

          <circle
            cx="140"
            cy="203"
            r="2"
            fill="currentColor"
            opacity="0.5"
          />
        </motion.g>

        <circle
          cx="140"
          cy="110"
          r="45"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeDasharray="3 5"
        />
      </svg>

      {/* Dynamic Center Icon */}

      <div
        className="
          relative z-10
          flex h-[60px] w-[60px]
          sm:h-[68px] sm:w-[68px]
          items-center justify-center
          rounded-full
          border border-[#d8b96c]/60
          bg-[#19191f]
          shadow-[0_0_25px_rgba(216,185,108,0.15)]
        "
      >
        <span
          className="
            pointer-events-none
            absolute inset-1.5
            rounded-full
            border border-[#d8b96c]/15
          "
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeItem.title}
            initial={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.8,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease,
            }}
          >
            <Icon
              size={28}
              strokeWidth={1.4}
              className="text-[#d8b96c]"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ========================================
   COMPACT SERVICE SPOTLIGHT
======================================== */

function ServiceSpotlight({
  activeItem,
  activeIndex,
  reduceMotion,
}) {
  return (
    <motion.div
      id="marketing-service-spotlight"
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
          -z-10 h-52 w-52
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#d8b96c]/10
          blur-[70px]
        "
      />

      {/* Spotlight Header */}

      <div className="flex items-center justify-between gap-2">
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
            Service Spotlight
          </span>
        </div>

        <span
          className="
            text-[10px]
            font-medium
            tracking-wider
            text-[#d8b96c]
          "
        >
          {String(activeIndex + 1).padStart(2, "0")}
          {" / "}
          {String(services.length).padStart(2, "0")}
        </span>
      </div>

      {/* Animated Sculpture */}

      <div className="mt-2">
        <ServiceSculpture
          activeItem={activeItem}
          reduceMotion={reduceMotion}
        />
      </div>

      {/* Dynamic Service Content */}

      <div
        aria-live="polite"
        className="mt-2 grid"
      >
        {/* Invisible sizing content prevents layout shifts */}

        {services.map((item) => (
          <div
            key={item.title}
            aria-hidden="true"
            className="
              invisible pointer-events-none
              col-start-1 row-start-1
            "
          >
            <span className="text-[9px]">
              Digital Marketing Expertise
            </span>

            <div className="mt-2 text-[17px] sm:text-[19px] font-semibold leading-snug">
              {item.title}
            </div>

            <p className="mt-2 text-[12px] leading-[1.75]">
              {item.description}
            </p>
          </div>
        ))}

        <div className="col-start-1 row-start-1 min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeItem.title}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -5,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
                ease,
              }}
            >
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-px w-5 bg-[#d8b96c]"
                />

                <span
                  className="
                    text-[8px] sm:text-[9px]
                    font-medium uppercase
                    tracking-[0.12em]
                    text-[#d8b96c]
                  "
                >
                  Digital Marketing Expertise
                </span>
              </div>

              <h3
                className="
                  mt-2
                  text-[17px]
                  sm:text-[19px]
                  font-semibold
                  leading-snug
                  text-white
                "
              >
                {activeItem.title}
              </h3>

              <p
                className="
                  mt-2
                  text-[12px]
                  leading-[1.75]
                  text-[#b9b9c4]
                "
              >
                {activeItem.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Discover Service Link */}

      <div
        className="
          mt-4
          border-t border-[#d8b96c]/15
          pt-3
        "
      >
        <Link
          to={activeItem.href}
          aria-label={`Discover ${activeItem.title}`}
          className="
            group flex w-full
            items-center justify-between
            gap-3 rounded-lg
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-[#d8b96c]
          "
        >
          <span
            className="
              text-[12px]
              font-medium
              text-[#d8b96c]
              transition-colors duration-300
              group-hover:text-white
            "
          >
            Discover This Service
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
              text-[#d8b96c]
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
   MAIN DIGITAL MARKETING SECTION
======================================== */

export default function ServicesMarketing() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const activeItem = services[activeIndex];

  return (
    <section
      id="digital-marketing"
      aria-labelledby="digital-marketing-heading"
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
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-12
          "
        >
          {/* =====================================
              LEFT SIDE CONTENT
          ===================================== */}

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
            className="min-w-0"
          >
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
                Marketing With Purpose
              </span>

              <span
                aria-hidden="true"
                className="h-px w-8 bg-[var(--zen-gold)]"
              />
            </div>

            {/* Section Heading */}

            <h2
              id="digital-marketing-heading"
              className="
                text-[22px]
                sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
              "
            >
              Make Your Brand

              <span className="block text-[var(--zen-gold)]">
                Impossible to Overlook.
              </span>
            </h2>

            {/* Section Introduction */}

            <p
              className="
                mt-3 max-w-[540px]
                text-[14px] lg:text-[15px]
                leading-[1.8]
                text-[var(--muted)]
              "
            >
              Our digital marketing services help
              businesses connect with the right audience.
              We combine search marketing with paid
              advertising and social media strategies
              to build a stronger digital presence.
            </p>

            {/* Interactive Service Directory */}

            <div
              className="
                mt-4 sm:mt-5
                border-t
                border-[var(--border-color)]
              "
            >
              {services.map((item, index) => (
                <ServiceRow
                  key={item.title}
                  item={item}
                  index={index}
                  isActive={activeIndex === index}
                  onSelect={() => setActiveIndex(index)}
                />
              ))}
            </div>
          </motion.div>

          {/* =====================================
              RIGHT SIDE SERVICE SPOTLIGHT
          ===================================== */}

          <ServiceSpotlight
            activeItem={activeItem}
            activeIndex={activeIndex}
            reduceMotion={reduceMotion}
          />
        </div>
      </div>
    </section>
  );
}
