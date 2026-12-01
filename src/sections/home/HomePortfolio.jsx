
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import { Link } from "react-router-dom";
import {
  LayoutGrid,
  Monitor,
  Search,
  MousePointerClick,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

/* ========================================
   PORTFOLIO CONFIGURATION
======================================== */

const ease = [0.22, 1, 0.36, 1];

const categories = [
  {
    id: "all",
    label: "All Projects",
    Icon: LayoutGrid,
  },
  {
    id: "website",
    label: "Websites",
    Icon: Monitor,
  },
  {
    id: "seo",
    label: "SEO",
    Icon: Search,
  },
  {
    id: "google-ads",
    label: "Google Ads",
    Icon: MousePointerClick,
  },
];

/* ========================================
   PORTFOLIO PROJECTS
   Verify service categories before publishing
======================================== */

const projects = [
  {
    id: "frontline",
    title: "Frontline Limousine",
    category: ["website", "seo"],
    service: "Website Development & SEO",
    image: "/images/portfolio/frontline.png",
    website: "https://frontlinelimo.com/",
    alt: "Frontline Limousine website preview",
  },
  {
    id: "golden-west",
    title: "Golden West Airport Shuttle",
    category: ["website", "seo"],
    service: "Website Development & SEO",
    image: "/images/portfolio/frontline.png",
    website: "https://goldenwestairportshuttle.com/",
    alt: "Golden West Airport Shuttle website preview",
  },
  {
    id: "exec-rides",
    title: "Exec Rides AZ",
    category: ["seo", "google-ads"],
    service: "SEO & Google Ads",
    image: "/images/portfolio/frontline.png",
    website: "https://execridesaz.com/",
    alt: "Exec Rides AZ website preview",
  },
];

/* ========================================
   HOME PORTFOLIO SECTION
======================================== */

export default function HomePortfolio() {
  const [activeCategory, setActiveCategory] =
    useState("all");

  const reduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) =>
          project.category.includes(activeCategory)
        );

  return (
    <section
      id="portfolio"
      aria-labelledby="home-portfolio-heading"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[var(--background)]
        py-16 sm:py-20 lg:py-24
        text-[var(--foreground)]
        transition-colors duration-300
      "
    >
      {/* ========================================
          BACKGROUND DECORATIONS
      ======================================== */}

      <svg
        aria-hidden="true"
        viewBox="0 0 350 350"
        className="
          pointer-events-none absolute
          -bottom-24 -left-24
          h-[300px] w-[300px]
          fill-none
          text-[var(--zen-gold)]
          opacity-20
          sm:h-[350px] sm:w-[350px]
        "
      >
        {[155, 205, 255, 305].map((radius) => (
          <circle
            key={radius}
            cx="0"
            cy="350"
            r={radius}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 350 350"
        className="
          pointer-events-none absolute
          -right-24 -top-24
          h-[300px] w-[300px]
          fill-none
          text-[var(--zen-gold)]
          opacity-20
          sm:h-[350px] sm:w-[350px]
        "
      >
        {[155, 205, 255, 305].map((radius) => (
          <circle
            key={radius}
            cx="350"
            cy="0"
            r={radius}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Subtle Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-40 -left-40
          h-[350px] w-[350px]
          rounded-full
          bg-[var(--zen-gold-soft)]
          opacity-30 blur-[120px]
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
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.75,
            ease,
          }}
          className="
            mx-auto mb-8
            max-w-[850px]
            text-center
            sm:mb-10
          "
        >
          {/* Eyebrow */}

          <div
            className="
              mb-5 flex items-center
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
              Our Portfolio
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
            id="home-portfolio-heading"
            className="
              text-[22px]
              font-semibold
              leading-[1.3]
              tracking-tight
              sm:text-[26px]
              lg:text-[30px]
            "
          >
            Real Projects.{" "}

            <span className="text-[var(--zen-gold)]">
              Meaningful Results.
            </span>
          </h2>

          {/* Section Description */}

          <p
            className="
              mx-auto mt-4
              max-w-[680px]
              text-[13px]
              leading-[1.8]
              text-[var(--muted)]
              sm:text-[14px]
              lg:text-[15px]
            "
          >
            Take a closer look at the websites and
            marketing projects we have completed for
            businesses across different industries.
          </p>
        </motion.div>

        {/* ========================================
            PORTFOLIO CATEGORY FILTERS
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease,
          }}
          role="group"
          aria-label="Filter portfolio projects"
          className="
            mx-auto mb-8
            flex w-full flex-wrap
            items-center justify-center
            gap-2
            sm:mb-10 sm:gap-3
          "
        >
          {categories.map(({ id, label, Icon }) => {
            const isActive = activeCategory === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveCategory(id)}
                aria-pressed={isActive}
                className={`
                  relative isolate
                  inline-flex min-h-10
                  cursor-pointer
                  items-center justify-center
                  gap-2 whitespace-nowrap
                  rounded-full border
                  px-3 py-2
                  text-[11px] font-semibold
                  transition-colors duration-300
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                  sm:px-5 sm:text-[13px]

                  ${
                    isActive
                      ? `
                        border-transparent
                        text-white
                        dark:text-[#111111]
                      `
                      : `
                        border-[var(--border-color)]
                        bg-transparent
                        text-[var(--foreground)]
                        hover:border-[var(--zen-gold)]
                        hover:bg-[var(--zen-gold-soft)]
                      `
                  }
                `}
              >
                {/* Animated Active Pill */}

                {isActive && (
                  <motion.span
                    layoutId={
                      reduceMotion
                        ? undefined
                        : "home-portfolio-active-filter"
                    }
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute inset-0 z-0
                      rounded-full
                      bg-[#171717]
                      dark:bg-[var(--zen-gold)]
                    "
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 32,
                    }}
                  />
                )}

                <Icon
                  size={15}
  strokeWidth={1.8}
  aria-hidden="true"
  className="relative z-10 shrink-0"
/>

<span className="relative z-10 whitespace-nowrap">
  {label}
</span>

                {label}
              </button>
            );
          })}
        </motion.div>

        {/* ========================================
            PORTFOLIO PROJECT GRID
        ======================================== */}

        <motion.div
          layout={!reduceMotion}
          className="
            grid grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3 lg:gap-6
          "
        >
          <AnimatePresence
            initial={false}
            mode="popLayout"
          >
            {filteredProjects.map((project) => (
              <motion.article
                layout={!reduceMotion}
                key={project.id}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 0.96,
                        y: 20,
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.95,
                        y: 10,
                      }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  ease,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="
                  group relative isolate
                  flex min-w-0 flex-col
                  overflow-hidden
                  rounded-[22px]
                  border border-[var(--border-color)]
                  bg-[var(--surface)]
                  p-4
                  shadow-[0_10px_30px_rgba(0,0,0,0.025)]
                  transition-[border-color,box-shadow]
                  duration-300
                  hover:border-[var(--zen-gold)]
                  hover:shadow-[0_15px_40px_rgba(169,135,67,0.08)]
                  sm:p-5
                  dark:shadow-none
                "
              >
                {/* ========================================
                    PROJECT IMAGE AREA
                ======================================== */}

                <div
                  className="
                    relative flex
                    min-h-[180px] w-full
                    items-center justify-center
                    overflow-hidden
                    rounded-[16px]
                    bg-[var(--zen-gold-soft)]
                    px-4 pb-5 pt-7
                    sm:min-h-[200px]
                    lg:min-h-[220px]
                  "
                >
                  {/* Decorative Background */}

                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute
                      left-1/2 top-1/2
                      h-44 w-44
                      -translate-x-1/2
                      -translate-y-1/2
                      rounded-full
                      bg-[var(--zen-gold-soft)]
                      blur-[55px]
                    "
                  />

                  {/* ========================================
                      CSS LAPTOP MOCKUP
                  ======================================== */}

                  <div
                    className="
                      relative z-10
                      w-full max-w-[440px]
                      transition-transform
                      duration-500
                      motion-safe:group-hover:-translate-y-1
                      motion-safe:group-hover:scale-[1.035]
                    "
                  >
                    {/* Laptop Screen Frame */}

                    <div
                      className="
                        relative mx-auto
                        w-[90%]
                        rounded-t-[12px]
                        rounded-b-[4px]
                        border border-[#52525b]
                        bg-[#18181b]
                        p-[6px] pt-[12px]
                        shadow-[0_12px_25px_rgba(0,0,0,0.15)]
                      "
                    >
                      {/* Laptop Camera */}

                      <span
                        aria-hidden="true"
                        className="
                          absolute left-1/2 top-[4px]
                          h-[3px] w-[3px]
                          -translate-x-1/2
                          rounded-full bg-[#71717a]
                        "
                      />

                      {/* Website Screenshot */}

                      <div
                        className="
                          relative
                          aspect-[16/10]
                          w-full overflow-hidden
                          rounded-[3px]
                          bg-[#27272a]
                        "
                      >
                        <img
                          src={project.image}
                          alt={project.alt}
                          loading="lazy"
                          decoding="async"
                          width="1280"
                          height="800"
                          className="
                            h-full w-full
                            object-cover object-top
                            transition-transform
                            duration-700
                            motion-safe:group-hover:scale-[1.025]
                          "
                        />
                      </div>
                    </div>

                    {/* Laptop Keyboard Base */}

                    <div
                      aria-hidden="true"
                      className="
                        relative mx-auto
                        h-[7px] w-full
                        rounded-b-[50%]
                        rounded-t-[2px]
                        bg-gradient-to-b
                        from-[#d4d4d8]
                        via-[#a1a1aa]
                        to-[#52525b]
                        shadow-[0_5px_8px_rgba(0,0,0,0.2)]
                      "
                    >
                      <span
                        className="
                          absolute left-1/2 top-0
                          h-[3px] w-[22%]
                          -translate-x-1/2
                          rounded-b-[5px]
                          bg-[#71717a]
                        "
                      />
                    </div>
                  </div>
                </div>

                {/* ========================================
                    PROJECT INFORMATION
                ======================================== */}

                <div
                  className="
                    relative z-10
                    mt-5 flex flex-1
                    items-center
                    justify-between
                    gap-3
                  "
                >
                  <div className="min-w-0 flex-1">
                    {/* Project Name */}

                    <h3
                      className="
                        text-[15px]
                        font-semibold
                        leading-[1.4]
                        text-[var(--foreground)]
                        sm:text-[16px]
                        xl:text-[17px]
                      "
                    >
                      {project.title}
                    </h3>

                    {/* Project Service Badge */}

                    <span
                      className="
                        mt-2 inline-block
                        rounded-full
                        bg-[var(--zen-gold-soft)]
                        px-3 py-1.5
                        text-[10px]
                        font-medium
                        leading-[1.4]
                        text-[var(--foreground)]
                        sm:text-[11px]
                      "
                    >
                      {project.service}
                    </span>
                  </div>

                  {/* View Project Link */}

                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} website in a new tab`}
                    className="
                      group/link inline-flex
                      shrink-0 items-center
                      gap-2 rounded-full
                      text-[11px]
                      font-semibold
                      text-[var(--foreground)]
                      transition-colors duration-300
                      hover:text-[var(--zen-gold)]
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-[var(--zen-gold)]
                    "
                  >
                    <span className="hidden xl:inline">
                      View Project
                    </span>

                    <span
                      className="
                        flex h-10 w-10
  min-h-10 min-w-10
  shrink-0
  aspect-square
  items-center justify-center
  rounded-full
  bg-[var(--zen-gold-soft)]
  text-[var(--zen-gold)]
  transition-colors duration-300
  group-hover/link:bg-[var(--zen-gold)]
  group-hover/link:text-[#111111]
                      "
                    >
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="
                          shrink-0
    transition-transform duration-300
    motion-safe:group-hover/link:translate-x-0.5
    motion-safe:group-hover/link:-translate-y-0.5
                        "
                      />
                    </span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Accessible Filter Results */}

        <p className="sr-only" aria-live="polite">
          {filteredProjects.length} projects displayed.
        </p>

        {/* ========================================
            VIEW FULL PORTFOLIO CTA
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
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease,
          }}
          className="
            mt-10 flex items-center
            justify-center
            sm:mt-12
          "
        >
          <Link
            to="/portfolio"
            className="
              group inline-flex
              min-h-12 items-center
              justify-center gap-5
              whitespace-nowrap
              rounded-full
              bg-[#171717]
              px-7 py-3
              text-[13px]
              font-semibold text-white
              shadow-[0_10px_30px_rgba(0,0,0,0.1)]
              transition-all duration-300
              motion-safe:hover:-translate-y-1
              hover:shadow-[0_15px_35px_rgba(0,0,0,0.15)]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[var(--zen-gold)]
              dark:bg-[var(--zen-gold)]
              dark:text-[#111111]
              sm:text-[14px]
            "
          >
            View Full Portfolio

            <ArrowRight
              size={18}
              aria-hidden="true"
              className="
                transition-transform duration-300
                motion-safe:group-hover:translate-x-1
              "
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
