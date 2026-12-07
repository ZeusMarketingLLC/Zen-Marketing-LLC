
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Monitor,
  Tablet,
  Smartphone,
  ArrowUpRight,
  Asterisk,
  CodeXml,
  Globe,
  ShoppingBag,
  Settings,
  Layers,
  Check,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   TECHNOLOGY SERVICES DATA
======================================== */

const services = [
  {
    title: "Website Development",
    icon: Globe,
    href: "/services/website-development",
  },
  {
    title: "WordPress Development",
    icon: Layers,
    href: "/services/wordpress-development",
  },
  {
    title: "Ecommerce Development",
    icon: ShoppingBag,
    href: "/services/ecommerce-development",
  },
  {
    title: "Custom Web Development",
    icon: CodeXml,
    href: "/services/custom-web-development",
  },
  {
    title: "Website Maintenance & Support",
    icon: Settings,
    href: "/services/website-maintenance",
  },
];

const devices = [
  {
    id: "desktop",
    label: "Desktop",
    icon: Monitor,
  },
  {
    id: "tablet",
    label: "Tablet",
    icon: Tablet,
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: Smartphone,
  },
];

const deviceWidths = {
  desktop: "95%",
  tablet: "75%",
  mobile: "45%",
};

/* ========================================
   PREMIUM ARCHITECTURE ARTWORK
======================================== */

function ArchitectureArtwork() {
  return (
    <svg
      viewBox="0 0 180 190"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="zen-tech-wall"
          x2="1"
          y2="1"
        >
          <stop stopColor="#e2d3bd" />
          <stop offset="1" stopColor="#97816b" />
        </linearGradient>

        <linearGradient id="zen-tech-arch">
          <stop stopColor="#665443" />
          <stop offset="1" stopColor="#bba187" />
        </linearGradient>

        <linearGradient
          id="zen-tech-floor"
          x2="0"
          y2="1"
        >
          <stop stopColor="#998574" />
          <stop offset="1" stopColor="#d7c4ad" />
        </linearGradient>
      </defs>

      {/* Background Wall */}

      <rect
        width="180"
        height="190"
        fill="url(#zen-tech-wall)"
      />

      {/* Floor */}

      <path
        d="M0 160L180 137V190H0Z"
        fill="url(#zen-tech-floor)"
      />

      {/* Main Architecture Arch */}

      <path
        d="M22 160V74A44 44 0 0 1 110 74V149Z"
        fill="#c5af93"
      />

      <path
        d="M34 158V76A32 32 0 0 1 98 76V151Z"
        fill="url(#zen-tech-arch)"
      />

      {/* Secondary Architecture Arch */}

      <path
        d="M107 150V57A30 30 0 0 1 167 57V141Z"
        fill="#e7d9c4"
      />

      <path
        d="M118 149V59A19 19 0 0 1 156 59V143Z"
        fill="#9a856c"
      />

      {/* Plant Shadow */}

      <ellipse
        cx="115"
        cy="174"
        rx="39"
        ry="6"
        fill="#413627"
        opacity=".16"
      />

      {/* Plant Pot */}

      <path
        d="M92 149Q115 144 136 149L130 174Q115 179 98 174Z"
        fill="#6b5947"
      />

      <ellipse
        cx="114"
        cy="149"
        rx="22"
        ry="5"
        fill="#99816b"
      />

      {/* Plant Stems */}

      <g
        fill="none"
        stroke="#514b36"
        strokeWidth="1.3"
      >
        <path d="M114 149Q112 108 92 87" />
        <path d="M114 149Q135 113 143 94" />
        <path d="M114 149Q101 113 102 100" />
      </g>

      {/* Plant Leaves */}

      <g fill="#766f51">
        <ellipse
          cx="93"
          cy="89"
          rx="4"
          ry="11"
          transform="rotate(-30 93 89)"
        />

        <ellipse
          cx="143"
          cy="97"
          rx="5"
          ry="13"
          transform="rotate(35 143 97)"
        />

        <ellipse
          cx="102"
          cy="106"
          rx="4"
          ry="10"
          transform="rotate(-15 102 106)"
        />
      </g>

      {/* Natural Lighting */}

      <path
        d="M0 0H24L180 125V145Z"
        fill="#ffffff"
        opacity=".12"
      />
    </svg>
  );
}

/* ========================================
   RESPONSIVE WEBSITE PREVIEW
======================================== */

function WebsitePreview({
  device,
  reduceMotion,
}) {
  const isMobile = device === "mobile";
  const isTablet = device === "tablet";

  return (
    <motion.div
      initial={false}
      animate={{
        width: deviceWidths[device],
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        ease,
      }}
      aria-hidden="true"
      className={`
        relative z-10 mx-auto
        min-w-0 overflow-hidden
        border border-[#d8b96c]/60
        bg-[#f5f1e8]
        text-[#302c24]
        shadow-[0_18px_40px_rgba(0,0,0,0.4)]
        ${
          isMobile
            ? "max-w-[135px] rounded-[13px]"
            : "max-w-[390px] rounded-[10px]"
        }
      `}
    >

      {/* Browser Toolbar */}

      <div
        className="
          flex items-center gap-1
          bg-[#292932]
          px-2.5 py-2
        "
      >
        {[0, 1, 2].map((item) => (
          <span
            key={item}
            className="
              h-[5px] w-[5px]
              shrink-0 rounded-full
              bg-[#d8b96c]/70
            "
          />
        ))}

        {!isMobile && (
          <span
            className="
              ml-3 min-w-0 flex-1
              truncate rounded
              bg-white/5
              px-2 py-0.5
              text-center text-[7px]
              text-white/50
            "
          >
            studio.example
          </span>
        )}
      </div>

      {/* Website Body */}

      <div
        className={isMobile ? "p-2" : "p-3.5"}
      >

        {/* Website Navigation */}

        <div
          className="
            flex items-center
            justify-between gap-2
          "
        >
          <span
            className={`
              font-serif font-semibold
              tracking-tight
              ${
                isMobile
                  ? "text-[15px]"
                  : "text-[21px]"
              }
            `}
          >
            forma
            <span className="text-[#a98743]">
              .
            </span>
          </span>

          {isMobile ? (
            <span className="text-[12px]">
              ≡
            </span>
          ) : (
            <div
              className="
                flex items-center
                gap-2 text-[7px]
                text-[#756c60]
              "
            >
              <span>Studio</span>
              <span>Work</span>
              <span>About</span>
            </div>
          )}
        </div>

        {/* =====================================
            WEBSITE HERO
        ===================================== */}

        <div
          className={`
            grid items-center
            ${
              isMobile
                ? "grid-cols-1 gap-2 py-2"
                : "grid-cols-[1.1fr_0.9fr] gap-3 py-3"
            }
          `}
        >

          {/* Website Text */}

          <div className="min-w-0">
            <span
              className={`
                block font-medium uppercase
                tracking-[0.08em]
                text-[#8b7352]
                ${
                  isMobile
                    ? "text-[5px]"
                    : "text-[6px]"
                }
              `}
            >
              Independent Creative Studio
            </span>

            <div
              className={`
                mt-2 font-serif
                leading-[1.05]
                tracking-[-0.04em]
                ${
                  isMobile
                    ? "text-[17px]"
                    : isTablet
                      ? "text-[22px]"
                      : "text-[24px] sm:text-[29px]"
                }
              `}
            >
              Space for
              <br />
              better ideas
              <span className="text-[#a98743]">
                .
              </span>
            </div>

            {!isMobile && (
              <span
                className="
                  mt-2 block text-[8px]
                  leading-relaxed
                  text-[#756c60]
                "
              >
                Thoughtful spaces.
                Meaningful experiences.
              </span>
            )}

            {/* Decorative Website Button */}

            <span
              className={`
                mt-2 inline-block
                rounded-sm
                bg-[#39352e]
                text-white
                ${
                  isMobile
                    ? "px-1.5 py-1 text-[5px]"
                    : "px-2.5 py-1.5 text-[7px]"
                }
              `}
            >
              Discover our work ↗
            </span>
          </div>

          {/* Website Architecture Artwork */}

          <div
            className={`
              overflow-hidden
              bg-[#c5af93]
              ${
                isMobile
                  ? `
                    row-start-1
                    aspect-[1.8]
                    rounded-t-[30px]
                    rounded-b-sm
                  `
                  : `
                    aspect-[0.9]
                    max-h-[150px]
                    rounded-t-full
                    rounded-b-sm
                  `
              }
            `}
          >
            <ArchitectureArtwork />
          </div>
        </div>

        {/* Website Footer */}

        {!isMobile && (
          <div
            className="
              flex items-center
              justify-between gap-2
              border-t border-[#bba187]/40
              pt-2
              text-[6px]
              uppercase tracking-wider
              text-[#8b7352]
            "
          >
            <span>Architecture</span>
            <span>Interiors</span>
            <span>Creative Spaces</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ========================================
   INTERACTIVE TECHNOLOGY WORKSPACE
======================================== */

function TechnologyWorkspace({ reduceMotion }) {
  const [device, setDevice] = useState("desktop");

  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : 20,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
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

      {/* Background Gold Glow */}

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
          WORKSPACE HEADER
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
            className="
              shrink-0
              text-[#d8b96c]
            "
          />

          <span
            className="
              text-[8px] sm:text-[10px]
              font-medium uppercase
              tracking-[0.12em]
              text-[#d8b96c]
            "
          >
            Zen Development Studio
          </span>
        </div>

        <div className="flex items-center gap-1.5">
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
              whitespace-nowrap
              text-[8px]
              uppercase tracking-wider
              text-[#d8b96c]/80
            "
          >
            Live Preview
          </span>
        </div>
      </div>

      {/* =====================================
          WEBSITE MOCKUP CANVAS
      ===================================== */}

      <div
        className="
          relative flex
          min-h-[255px]
          sm:min-h-[270px]
          items-center justify-center
          px-1 pt-4 pb-9
          sm:px-3
        "
      >

        {/* Decorative Background Ring */}

        <div
          aria-hidden="true"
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

        {/* Dynamic Website Mockup */}

        <WebsitePreview
          device={device}
          reduceMotion={reduceMotion}
        />

        {/* Floating Responsive Card */}

        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? { y: 0 }
              : { y: [0, -4, 0] }
          }
          transition={{
            duration: 4,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="
            pointer-events-none
            absolute bottom-2 right-0
            z-20
            flex items-center gap-2
            rounded-lg
            border border-[#d8b96c]/30
            bg-[#292932]/95
            px-2.5 py-2
            shadow-[0_8px_25px_rgba(0,0,0,0.25)]
            backdrop-blur-md
          "
        >
          <span
            className="
              flex h-7 w-7
              shrink-0 items-center
              justify-center rounded-full
              bg-[#d8b96c]/15
              text-[#d8b96c]
            "
          >
            <Check
              size={14}
              strokeWidth={1.8}
            />
          </span>

          <div>
            <span
              className="
                block text-[10px]
                font-medium text-white
              "
            >
              Responsive Layout
            </span>

            <span
              className="
                mt-0.5 block
                text-[8px]
                text-[#b9b9c4]
              "
            >
              Built for every screen
            </span>
          </div>
        </motion.div>
      </div>

      {/* =====================================
          DEVICE SELECTION BUTTONS
      ===================================== */}

      <div
        role="group"
        aria-label="Website preview device"
        className="
          flex flex-wrap
          items-center justify-center
          gap-1.5 sm:gap-2
          border-t border-[#d8b96c]/15
          pt-3
        "
      >
        {devices.map(
          ({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={device === id}
              onClick={() => setDevice(id)}
              className={`
                inline-flex min-w-0
                cursor-pointer
                items-center justify-center
                gap-1.5
                rounded-full border
                px-2.5 py-2
                sm:px-3.5
                text-[10px] sm:text-[11px]
                transition-colors duration-300
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#d8b96c]
                ${
                  device === id
                    ? `
                      border-[#d8b96c]
                      bg-[#d8b96c]
                      text-[#19191f]
                    `
                    : `
                      border-white/10
                      text-white/60
                      hover:border-[#d8b96c]
                      hover:text-[#d8b96c]
                    `
                }
              `}
            >
              <Icon
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0"
              />

              {label}
            </button>
          )
        )}
      </div>

      {/* =====================================
          WORKSPACE FOOTER
      ===================================== */}

      <div
        className="
          mt-3 flex items-center
          justify-between gap-2
          text-[8px] sm:text-[9px]
          uppercase tracking-wider
          text-[#d8b96c]/70
        "
      >
        <span aria-live="polite">
          {device} Experience
        </span>

        <span>
          HTML / CSS / REACT
        </span>
      </div>
    </motion.div>
  );
}

/* ========================================
   MAIN WEB & TECHNOLOGY SECTION
======================================== */

export default function ServicesTechnology() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="web-technology"
      aria-labelledby="web-technology-heading"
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
            viewport={{
              once: true,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              ease,
            }}
            className="min-w-0"
          >

            {/* Section Eyebrow */}

            <div
              className="
                mb-3 flex items-center
                gap-2.5
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-2 w-2 rounded-full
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
                Technology With Purpose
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
              id="web-technology-heading"
              className="
                text-[22px]
                sm:text-[26px]
                lg:text-[30px]
                font-semibold
                leading-[1.25]
                tracking-[-0.025em]
              "
            >
              Build Something

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                Worth Experiencing.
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
              We combine creative thinking with
              practical website development and
              digital technology. Our services help
              businesses create better online
              experiences and support customer needs.
            </p>

            {/* =====================================
                TECHNOLOGY SERVICE DIRECTORY
            ===================================== */}

            <div
              className="
                mt-4 sm:mt-5
                border-t
                border-[var(--border-color)]
              "
            >
              {services.map(
                (
                  {
                    title,
                    icon: Icon,
                    href,
                  },
                  index
                ) => (
                  <Link
                    key={title}
                    to={href}
                    className="
                      group flex items-center
                      gap-3 sm:gap-4
                      border-b
                      border-[var(--border-color)]
                      px-1.5 py-2.5
                      sm:py-3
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
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    {/* Service Icon */}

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

                    {/* Service Title */}

                    <h3
                      className="
                        min-w-0 flex-1
                        text-[13px]
                        sm:text-[14px]
                        lg:text-[15px]
                        font-medium leading-snug
                        transition-colors duration-300
                        group-hover:text-[var(--zen-gold)]
                      "
                    >
                      {title}
                    </h3>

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
                )
              )}
            </div>
          </motion.div>

          {/* =====================================
              RIGHT SIDE TECHNOLOGY WORKSPACE
          ===================================== */}

          <TechnologyWorkspace
            reduceMotion={reduceMotion}
          />
        </div>
      </div>
    </section>
  );
}
