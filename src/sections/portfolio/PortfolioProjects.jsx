
import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowDown,
  LayoutGrid,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const INITIAL_LIMIT = 8;
const LOAD_MORE_COUNT = 4;

/* ========================================
   DEMO PORTFOLIO PROJECTS
======================================== */

const demoProjects = [
  {
    id: 1,
    title: "Executive Transportation",
    category: "Web Development",
    industry: "Transportation",
    image: "",
    url: "",
    artwork: "website",
    size: "tall",
  },
  {
    id: 2,
    title: "Local Business Visibility",
    category: "SEO",
    industry: "Home Services",
    image: "",
    url: "",
    artwork: "seo",
    size: "short",
  },
  {
    id: 3,
    title: "Airport Transfer Campaign",
    category: "Google Ads",
    industry: "Transportation",
    image: "",
    url: "",
    artwork: "ads",
    size: "medium",
  },
  {
    id: 4,
    title: "Creative Social Campaign",
    category: "Social Media",
    industry: "Hospitality",
    image: "",
    url: "",
    artwork: "social",
    size: "tall",
  },
  {
    id: 5,
    title: "Modern Brand Identity",
    category: "Branding",
    industry: "Professional Services",
    image: "",
    url: "",
    artwork: "branding",
    size: "medium",
  },
  {
    id: 6,
    title: "Customer Acquisition Campaign",
    category: "Meta Ads",
    industry: "Retail & Ecommerce",
    image: "",
    url: "",
    artwork: "meta",
    size: "tall",
  },
  {
    id: 7,
    title: "Premium Business Website",
    category: "Web Development",
    industry: "Professional Services",
    image: "",
    url: "",
    artwork: "studio",
    size: "tall",
  },
  {
    id: 8,
    title: "Organic Search Strategy",
    category: "SEO",
    industry: "Transportation",
    image: "",
    url: "",
    artwork: "seo",
    size: "short",
  },
  {
    id: 9,
    title: "Visual Brand Collection",
    category: "Branding",
    industry: "Hospitality",
    image: "",
    url: "",
    artwork: "branding",
    size: "tall",
  },
  {
    id: 10,
    title: "Digital Retail Campaign",
    category: "Google Ads",
    industry: "Retail & Ecommerce",
    image: "",
    url: "",
    artwork: "ads",
    size: "short",
  },
  {
    id: 11,
    title: "Creative Content Collection",
    category: "Social Media",
    industry: "Professional Services",
    image: "",
    url: "",
    artwork: "social",
    size: "medium",
  },
  {
    id: 12,
    title: "Hospitality Website",
    category: "Web Development",
    industry: "Hospitality",
    image: "",
    url: "",
    artwork: "studio",
    size: "tall",
  },
];

/* ========================================
   PORTFOLIO CATEGORIES
======================================== */

const categories = [
  "All Projects",
  "Web Development",
  "SEO",
  "Google Ads",
  "Meta Ads",
  "Social Media",
  "Branding",
];

/* ========================================
   RESPONSIVE MASONRY SETTINGS
======================================== */

function getMasonrySettings(width) {
  if (width < 600) {
    return {
      columns: 2,
      gap: 10,
      heights: {
        short: 110,
        medium: 145,
        tall: 180,
      },
    };
  }

  if (width < 1000) {
    return {
      columns: 3,
      gap: 16,
      heights: {
        short: 120,
        medium: 170,
        tall: 230,
      },
    };
  }

  return {
    columns: 4,
    gap: 20,
    heights: {
      short: 150,
      medium: 220,
      tall: 290,
    },
  };
}

/* ========================================
   DEMO PROJECT ARTWORK
======================================== */

function ProjectArtwork({ type }) {
  return (
    <svg
      viewBox="0 0 200 180"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Decorative Background Orbits */}

      <g stroke="currentColor" opacity=".12">
        <ellipse
          cx="100"
          cy="90"
          rx="93"
          ry="58"
          transform="rotate(-20 100 90)"
        />

        <ellipse
          cx="100"
          cy="90"
          rx="85"
          ry="64"
          transform="rotate(20 100 90)"
        />
      </g>

      {/* ==================================
          WEBSITE DEVELOPMENT ARTWORK
      ================================== */}

      {type === "website" && (
        <>
          <rect
            x="17"
            y="31"
            width="166"
            height="113"
            rx="6"
            fill="var(--project-art-panel)"
            stroke="currentColor"
          />

          <path
            d="M17 43H183"
            stroke="currentColor"
            opacity=".5"
          />

          <g fill="currentColor">
            <circle cx="24" cy="37" r="1.5" />
            <circle cx="29" cy="37" r="1.5" />
            <circle cx="34" cy="37" r="1.5" />
          </g>

          <rect
            x="23"
            y="49"
            width="154"
            height="58"
            rx="2"
            fill="#242725"
          />

          <text
            x="30"
            y="62"
            fill="#d8b96c"
            fontSize="5"
          >
            EXECUTIVE TRAVEL
          </text>

          <text
            x="30"
            y="76"
            fill="#ffffff"
            fontSize="8"
            fontWeight="bold"
          >
            Arrive in Style.
          </text>

          <rect
            x="30"
            y="87"
            width="32"
            height="7"
            rx="2"
            fill="#d8b96c"
          />

          {/* Vehicle Illustration */}

          <path
            d="M105 87L116 72H147L161 87L168 91V99H99V93Z"
            fill="#575b5c"
            stroke="#b9b9b9"
          />

          <circle
            cx="115"
            cy="99"
            r="6"
            fill="#191919"
            stroke="#999999"
          />

          <circle
            cx="153"
            cy="99"
            r="6"
            fill="#191919"
            stroke="#999999"
          />

          {/* Website Cards */}

          <g fill="currentColor" opacity=".15">
            {[23, 76, 129].map((x) => (
              <rect
                key={x}
                x={x}
                y="114"
                width="48"
                height="22"
                rx="2"
              />
            ))}
          </g>

          {/* Mobile Website Preview */}

          <rect
            x="157"
            y="100"
            width="32"
            height="67"
            rx="5"
            fill="var(--project-art-panel)"
            stroke="currentColor"
          />

          <rect
            x="161"
            y="108"
            width="24"
            height="28"
            fill="#242725"
          />

          <path
            d="M164 144H182M164 149H176M169 160H177"
            stroke="currentColor"
          />
        </>
      )}

      {/* ==================================
          SEO ARTWORK
      ================================== */}

      {type === "seo" && (
        <>
          <rect
            x="17"
            y="36"
            width="166"
            height="108"
            rx="6"
            fill="var(--project-art-panel)"
            stroke="currentColor"
          />

          <path
            d="M17 50H183"
            stroke="currentColor"
            opacity=".4"
          />

          {/* Analytics Summary Cards */}

          <g fill="currentColor" opacity=".13">
            {[25, 77, 129].map((x) => (
              <rect
                key={x}
                x={x}
                y="57"
                width="46"
                height="20"
                rx="3"
              />
            ))}
          </g>

          {/* Chart Grid */}

          <g stroke="currentColor" opacity=".18">
            <path d="M28 93H172M28 112H172M28 132H172" />
            <path d="M65 83V136M100 83V136M135 83V136" />
          </g>

          {/* Organic Growth Chart */}

          <path
            d="M28 129L52 113L74 121L101 99L126 108L153 86L172 91"
            stroke="currentColor"
            strokeWidth="2"
          />

          <circle
            cx="153"
            cy="86"
            r="3"
            fill="currentColor"
          />
        </>
      )}

      {/* ==================================
          GOOGLE ADS ARTWORK
      ================================== */}

      {type === "ads" && (
        <>
          <rect
            x="17"
            y="36"
            width="166"
            height="108"
            rx="6"
            fill="var(--project-art-panel)"
            stroke="currentColor"
          />

          <path
            d="M17 50H183M28 132H172"
            stroke="currentColor"
            opacity=".4"
          />

          <g stroke="currentColor" opacity=".12">
            <path d="M28 75H172M28 95H172M28 115H172" />
          </g>

          {[22, 34, 29, 48, 59, 67].map(
            (height, index) => (
              <rect
                key={index}
                x={33 + index * 23}
                y={128 - height}
                width="14"
                height={height}
                rx="2"
                fill="currentColor"
                fillOpacity={0.15 + index * 0.09}
                stroke="currentColor"
                strokeOpacity=".5"
              />
            )
          )}
        </>
      )}

      {/* ==================================
          SOCIAL MEDIA ARTWORK
      ================================== */}

      {type === "social" && (
        <>
          {[0, 1, 2].map((index) => (
            <g
              key={index}
              transform={`translate(
                ${18 + index * 55},
                ${index === 1 ? 18 : 36}
              )`}
            >
              <rect
                width="51"
                height="119"
                rx="5"
                fill="var(--project-art-panel)"
                stroke="currentColor"
              />

              <circle
                cx="10"
                cy="11"
                r="4"
                fill="currentColor"
                opacity=".5"
              />

              <path
                d="M18 10H43M18 15H35"
                stroke="currentColor"
              />

              <rect
                x="4"
                y="23"
                width="43"
                height="68"
                rx="2"
                fill={
                  ["#a98743", "#555d52", "#b9a98a"][
                    index
                  ]
                }
              />

              <text
                x="25"
                y="37"
                textAnchor="middle"
                fontSize="5"
                fill="#ffffff"
              >
                CREATE.
              </text>

              <circle
                cx="25"
                cy="61"
                r="14"
                stroke="#ffffff"
                strokeOpacity=".7"
              />

              <path
                d="M14 74L25 50L36 74Z"
                stroke="#ffffff"
              />

              <path
                d="M6 99H20M6 108H43M6 113H34"
                stroke="currentColor"
                opacity=".7"
              />
            </g>
          ))}
        </>
      )}

      {/* ==================================
          BRAND IDENTITY ARTWORK
      ================================== */}

      {type === "branding" && (
        <>
          {/* Main Brand Card */}

          <g transform="translate(38 20) rotate(-9 50 60)">
            <rect
              width="100"
              height="128"
              rx="3"
              fill="#555d52"
            />

            <circle
              cx="50"
              cy="47"
              r="25"
              stroke="#d8b96c"
            />

            <path
              d="M50 28V66M34 37L66 57M34 57L66 37"
              stroke="#d8b96c"
            />

            <text
              x="50"
              y="91"
              textAnchor="middle"
              fill="#eee8da"
              fontSize="16"
              fontFamily="Georgia"
            >
              forma.
            </text>
          </g>

          {/* Secondary Brand Card */}

          <g transform="translate(92 60) rotate(11 30 40)">
            <rect
              width="66"
              height="85"
              rx="2"
              fill="#e6dcc7"
            />

            <circle
              cx="33"
              cy="25"
              r="13"
              stroke="#a98743"
            />

            <text
              x="33"
              y="52"
              textAnchor="middle"
              fontSize="13"
              fontFamily="Georgia"
              fill="#555d52"
            >
              forma.
            </text>

            <rect
              x="12"
              y="65"
              width="12"
              height="8"
              fill="#a98743"
            />

            <rect
              x="27"
              y="65"
              width="12"
              height="8"
              fill="#555d52"
            />

            <rect
              x="42"
              y="65"
              width="12"
              height="8"
              fill="#b5a990"
            />
          </g>
        </>
      )}

      {/* ==================================
          META ADS ARTWORK
      ================================== */}

      {type === "meta" && (
        <>
          <rect
            x="28"
            y="23"
            width="144"
            height="134"
            rx="7"
            fill="var(--project-art-panel)"
            stroke="currentColor"
          />

          <path
            d="M28 38H172"
            stroke="currentColor"
          />

          <rect
            x="39"
            y="49"
            width="122"
            height="53"
            rx="4"
            fill="currentColor"
            fillOpacity=".12"
          />

          <text
            x="100"
            y="68"
            textAnchor="middle"
            fontSize="8"
            fill="currentColor"
          >
            DISCOVER MORE
          </text>

          <rect
            x="75"
            y="80"
            width="50"
            height="10"
            rx="4"
            fill="currentColor"
          />

          {[18, 26, 21, 34, 40].map(
            (height, index) => (
              <rect
                key={index}
                x={45 + index * 24}
                y={146 - height}
                width="15"
                height={height}
                rx="2"
                fill="currentColor"
                fillOpacity=".3"
              />
            )
          )}
        </>
      )}

      {/* ==================================
          CREATIVE WEBSITE ARTWORK
      ================================== */}

      {type === "studio" && (
        <>
          <rect
            x="19"
            y="31"
            width="162"
            height="118"
            rx="6"
            fill="var(--project-art-panel)"
            stroke="currentColor"
          />

          <rect
            x="25"
            y="44"
            width="150"
            height="69"
            fill="#e5dcc7"
          />

          <text
            x="32"
            y="54"
            fontSize="6"
            fontWeight="bold"
            fill="#555d52"
          >
            STUDIO.
          </text>

          <text
            x="33"
            y="75"
            fontFamily="Georgia"
            fontSize="12"
            fill="#555d52"
          >
            Good spaces.
          </text>

          <text
            x="33"
            y="89"
            fontFamily="Georgia"
            fontSize="12"
            fill="#a98743"
          >
            Better ideas.
          </text>

          <path
            d="M116 106V78A24 24 0 0 1 164 78V106Z"
            fill="#aa9c7f"
          />

          <path
            d="M124 106V80A16 16 0 0 1 156 80V106Z"
            fill="#555d52"
          />

          <g fill="currentColor" opacity=".13">
            {[25, 77, 129].map((x) => (
              <rect
                key={x}
                x={x}
                y="120"
                width="47"
                height="22"
                rx="2"
              />
            ))}
          </g>
        </>
      )}
    </svg>
  );
}

/* ========================================
   ADAPTIVE PROJECT IMAGE
======================================== */

function ProjectImage({ project, height }) {
  const [failedImage, setFailedImage] = useState(null);

  const showImage =
    Boolean(project.image) &&
    failedImage !== project.image;

  return (
    <div
      style={{ height }}
      className="
        relative isolate
        w-full overflow-hidden

        bg-[#f4f1e9]
        dark:bg-[#19191f]

        [--project-art-panel:#fffdf8]
        dark:[--project-art-panel:#292932]

        text-[var(--zen-gold)]
        transition-colors duration-300
      "
    >
      {/* Adaptive Golden Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_center,var(--zen-gold-soft),transparent_75%)]
        "
      />

      {/* Actual Image or Demo Illustration */}

      {showImage ? (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          onError={() =>
            setFailedImage(project.image)
          }
          className="
            h-full w-full object-cover
            transition-transform duration-500
            motion-safe:group-hover:scale-[1.06]
          "
        />
      ) : (
        <div
          className="
            absolute inset-0
            flex items-center justify-center
            p-2 sm:p-3

            transition-transform duration-500
            motion-safe:group-hover:scale-[1.06]
          "
        >
          <ProjectArtwork type={project.artwork} />
        </div>
      )}

      {/* Project Number */}

      <span
        className="
          absolute left-2.5 top-2.5
          rounded-md border
          border-[var(--border-color)]
          bg-[var(--background)]
          px-2 py-1

          text-[9px] sm:text-[10px]
          font-medium tracking-widest
          text-[var(--zen-gold)]
        "
      >
        {String(project.id).padStart(2, "0")}
      </span>
    </div>
  );
}

/* ========================================
   PORTFOLIO PROJECT CARD
======================================== */

function ProjectCard({
  project,
  position,
  imageHeight,
  width,
  reduceMotion,
  onMeasure,
}) {
  const cardRef = useRef(null);

  /* Measure Actual Card Height */

  useLayoutEffect(() => {
    const element = cardRef.current;

    if (!element) return;

    const measure = () => {
      onMeasure(
        project.id,
        element.offsetHeight
      );
    };

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(element);

    return () => observer.disconnect();
  }, [
    project.id,
    width,
    imageHeight,
    onMeasure,
  ]);

  const projectLinkClass = `
    inline-flex w-full
    items-center justify-between gap-2

    text-[10px] sm:text-[11px]
    lg:text-[12px]
    font-medium
    text-[var(--zen-gold)]
  `;

  return (
    <motion.article
      ref={cardRef}
      initial={{
        opacity: reduceMotion ? 1 : 0,
        scale: reduceMotion ? 1 : 0.94,
        x: position.x,
        y: position.y,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        x: position.x,
        y: position.y,
      }}
      exit={{
        opacity: 0,
        scale: reduceMotion ? 1 : 0.94,
        transition: {
          duration: reduceMotion ? 0 : 0.25,
        },
      }}
      transition={{
        x: {
          duration: reduceMotion ? 0 : 0.55,
          ease,
        },
        y: {
          duration: reduceMotion ? 0 : 0.55,
          ease,
        },
        opacity: {
          duration: reduceMotion ? 0 : 0.35,
        },
        scale: {
          duration: reduceMotion ? 0 : 0.4,
          ease,
        },
      }}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width,
        transformOrigin: "center center",
      }}
      className="
        group min-w-0
        overflow-hidden

        rounded-[12px] sm:rounded-[14px]
        lg:rounded-[16px]

        border border-[var(--border-color)]
        bg-[var(--surface)]

        transition-colors duration-300
        hover:border-[var(--zen-gold)]
      "
    >
      {/* Project Image */}

      <ProjectImage
        project={project}
        height={imageHeight}
      />

      {/* Project Details */}

      <div className="p-3 sm:p-4 lg:p-5">
        {/* Project Category */}

        <span
          className="
            block
            text-[9px] sm:text-[10px]
            lg:text-[11px]

            font-medium uppercase
            tracking-[0.08em]
            text-[var(--zen-gold)]
          "
        >
          {project.category}
        </span>

        {/* Project Title */}

        <h3
          className="
            mt-2
            text-[15px]
            sm:text-[16px]
            lg:text-[17px]

            font-semibold
            leading-[1.4]
            wrap-break-word
            text-[var(--foreground)]
          "
        >
          {project.title}
        </h3>

        {/* Project Industry */}

        <p
          className="
            mt-1.5
            text-[11px] sm:text-[12px]
            lg:text-[13px]

            leading-[1.6]
            text-[var(--muted)]
          "
        >
          {project.industry}
        </p>

        {/* Project Footer */}

        <div
          className="
            mt-3
            border-t
            border-[var(--border-color)]
            pt-3
          "
        >
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View project: ${project.title}`}
              className={`
                ${projectLinkClass}
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[var(--zen-gold)]
              `}
            >
              View Project

              <ArrowUpRight
                size={15}
                strokeWidth={1.6}
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </a>
          ) : (
            <span className={projectLinkClass}>
              View Project

              <ArrowUpRight
                size={15}
                strokeWidth={1.6}
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ========================================
   MAIN PORTFOLIO PROJECTS SECTION
======================================== */

export default function PortfolioProjects() {
  const reduceMotion = useReducedMotion();

  const galleryRef = useRef(null);

  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const [visibleLimit, setVisibleLimit] =
    useState(INITIAL_LIMIT);

  const [galleryWidth, setGalleryWidth] =
    useState(0);

  const [cardHeights, setCardHeights] =
    useState({});

  /* ======================================
     OBSERVE GALLERY WIDTH
  ====================================== */

  useLayoutEffect(() => {
    const element = galleryRef.current;

    if (!element) return;

    const updateWidth = () => {
      const width = element.clientWidth;

      setGalleryWidth((previous) =>
        previous === width ? previous : width
      );
    };

    updateWidth();

    const observer = new ResizeObserver(
      updateWidth
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  /* ======================================
     STORE ACTUAL CARD HEIGHTS
  ====================================== */

  const handleMeasure = useCallback(
    (id, height) => {
      setCardHeights((previous) => {
        if (previous[id] === height) {
          return previous;
        }

        return {
          ...previous,
          [id]: height,
        };
      });
    },
    []
  );

  /* ======================================
     CATEGORY FILTERING
  ====================================== */

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") {
      return demoProjects;
    }

    return demoProjects.filter(
      (project) =>
        project.category === activeCategory
    );
  }, [activeCategory]);

  const visibleProjects = useMemo(
    () => filteredProjects.slice(0, visibleLimit),
    [filteredProjects, visibleLimit]
  );

  /* ======================================
     RESPONSIVE MASONRY CONFIGURATION
  ====================================== */

  const settings = useMemo(
    () => getMasonrySettings(galleryWidth),
    [galleryWidth]
  );

  const cardWidth = Math.max(
    0,
    (
      galleryWidth -
      settings.gap * (settings.columns - 1)
    ) / settings.columns
  );

  /* ======================================
     CALCULATE MASONRY POSITIONS

     Each project is placed in the
     shortest available column.
  ====================================== */

  const masonryLayout = useMemo(() => {
    const columnHeights = Array(
      settings.columns
    ).fill(0);

    const positions = {};

    visibleProjects.forEach((project) => {
      const shortestColumn =
        columnHeights.indexOf(
          Math.min(...columnHeights)
        );

      const imageHeight =
        settings.heights[project.size];

      const estimatedHeight =
        imageHeight + 130;

      const actualHeight =
        cardHeights[project.id] ||
        estimatedHeight;

      positions[project.id] = {
        x:
          shortestColumn *
          (cardWidth + settings.gap),

        y: columnHeights[shortestColumn],
      };

      columnHeights[shortestColumn] +=
        actualHeight + settings.gap;
    });

    return {
      positions,
      height: Math.max(
        0,
        Math.max(...columnHeights) -
          settings.gap
      ),
    };
  }, [
    visibleProjects,
    settings,
    cardWidth,
    cardHeights,
  ]);

  /* ======================================
     CATEGORY CHANGE HANDLER
  ====================================== */

  function handleCategoryChange(category) {
    if (category === activeCategory) return;

    setActiveCategory(category);
    setVisibleLimit(INITIAL_LIMIT);
  }

  /* ======================================
     LOAD MORE HANDLER
  ====================================== */

  function handleLoadMore() {
    setVisibleLimit(
      (previous) => previous + LOAD_MORE_COUNT
    );
  }

  const hasMore =
    visibleLimit < filteredProjects.length;

  /* ======================================
     SECTION REVEAL ANIMATION
  ====================================== */

  const reveal = (delay = 0) => ({
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 12,
    },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
    },
    transition: {
      duration: reduceMotion ? 0 : 0.5,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section
      id="portfolio-projects"
      aria-labelledby="portfolio-projects-heading"
      className="
        zen-section relative
        w-full overflow-hidden
        scroll-mt-28

        bg-[var(--background)]
        text-[var(--foreground)]

        py-6! sm:py-7! lg:py-8!
      "
    >
      <div
        className="
          mx-auto w-full
          max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >
        {/* ==================================
            SECTION HEADER
        ================================== */}

        <motion.header
          {...reveal()}
          className="
            mb-4 sm:mb-5

            flex flex-col gap-2
            sm:flex-row
            sm:items-end
            sm:justify-between
            sm:gap-6
          "
        >
          <div>
            {/* Eyebrow */}

            <div
              className="
                mb-2.5
                flex items-center gap-2.5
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
                  tracking-[0.16em]
                  text-[var(--zen-gold)]
                "
              >
                The Zen Collection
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
              id="portfolio-projects-heading"
              className="
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]

                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
              "
            >
              Our Work.{" "}

              <span className="text-[var(--zen-gold)]">
                Different Perspectives.
              </span>
            </h2>
          </div>

          {/* Section Description */}

          <p
            className="
              max-w-[350px]

              text-[13px]
              lg:text-[14px]
              leading-[1.75]
              text-[var(--muted)]

              sm:text-right
            "
          >
            Discover the creativity and strategy
            behind our digital projects.
          </p>
        </motion.header>

        {/* ==================================
            ANIMATED CATEGORY FILTERS
        ================================== */}

        <motion.div
          {...reveal(0.05)}
          role="group"
          aria-label="Filter portfolio projects"
          className="
            flex flex-wrap
            items-center gap-2

            border-y
            border-[var(--border-color)]

            py-3
          "
        >
          {categories.map((category) => {
            const isActive =
              activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  handleCategoryChange(category)
                }
                className={`
                  relative isolate
                  inline-flex min-h-8
                  cursor-pointer
                  items-center justify-center

                  rounded-full border
                  px-3 sm:px-4 py-1.5

                  text-[11px] sm:text-[12px]
                  font-medium

                  transition-colors duration-300

                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[var(--zen-gold)]

                  ${
                    isActive
                      ? `
                        border-[var(--zen-gold)]
                        text-[#19191f]
                      `
                      : `
                        border-[var(--border-color)]
                        bg-[var(--surface)]
                        text-[var(--muted)]

                        hover:border-[var(--zen-gold)]
                        hover:text-[var(--zen-gold)]
                      `
                  }
                `}
              >
                {/* Animated Active Category Pill */}

                {isActive && (
                  <motion.span
                    layoutId="portfolio-active-filter"
                    transition={{
                      duration:
                        reduceMotion ? 0 : 0.35,
                      ease,
                    }}
                    className="
                      pointer-events-none
                      absolute inset-0 -z-10
                      rounded-full
                      bg-[var(--zen-gold)]
                    "
                  />
                )}

                <span className="relative">
                  {category}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* ==================================
            PROJECT COUNTER
        ================================== */}

        <div
          className="
            flex flex-wrap
            items-center justify-between
            gap-2
            py-3 sm:py-4
          "
        >
          <span
            aria-live="polite"
            className="
              text-[11px] sm:text-[12px]
              text-[var(--muted)]
            "
          >
            Showing{" "}

            <span
              className="
                font-medium
                text-[var(--foreground)]
              "
            >
              {visibleProjects.length}
            </span>

            {" "}of {filteredProjects.length} projects
          </span>

          <div
            className="
              flex items-center gap-1.5

              text-[9px] sm:text-[10px]
              font-medium uppercase
              tracking-[0.12em]
              text-[var(--zen-gold)]
            "
          >
            <LayoutGrid
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            Project Gallery
          </div>
        </div>

        {/* ==================================
            ANIMATED MASONRY GALLERY
        ================================== */}

        <motion.div
          ref={galleryRef}
          initial={false}
          animate={{
            height:
              galleryWidth > 0
                ? masonryLayout.height
                : 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease,
          }}
          className="relative w-full"
        >
          <AnimatePresence>
            {galleryWidth > 0 &&
              visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  width={cardWidth}
                  imageHeight={
                    settings.heights[project.size]
                  }
                  position={
                    masonryLayout.positions[
                      project.id
                    ]
                  }
                  reduceMotion={reduceMotion}
                  onMeasure={handleMeasure}
                />
              ))}
          </AnimatePresence>
        </motion.div>

        {/* ==================================
            ANIMATED LOAD MORE BUTTON
        ================================== */}

        <AnimatePresence initial={false}>
          {hasMore && (
            <motion.div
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
                y: reduceMotion ? 0 : -8,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease,
              }}
              className="
                mt-5 sm:mt-6
                flex justify-center
              "
            >
              <button
                type="button"
                onClick={handleLoadMore}
                className="
                  group inline-flex
                  min-h-10
                  cursor-pointer
                  items-center justify-center
                  gap-2

                  rounded-full
                  border border-[var(--zen-gold)]/60

                  px-5 py-2.5 sm:px-6

                  text-[11px] sm:text-[12px]
                  font-medium
                  text-[var(--zen-gold)]

                  transition-colors duration-300

                  hover:border-[var(--zen-gold)]
                  hover:bg-[var(--zen-gold-soft)]

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--zen-gold)]
                "
              >
                Load More Projects

                <ArrowDown
                  size={15}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-y-0.5
                  "
                />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================================
            EMPTY CATEGORY MESSAGE
        ================================== */}

        {filteredProjects.length === 0 && (
          <div
            className="
              rounded-xl border
              border-dashed
              border-[var(--border-color)]
              bg-[var(--surface)]

              px-4 py-10
              text-center
            "
          >
            <LayoutGrid
              size={26}
              strokeWidth={1.4}
              className="
                mx-auto mb-3
                text-[var(--zen-gold)]
              "
            />

            <h3 className="text-[15px] font-semibold">
              No Projects Found
            </h3>

            <p
              className="
                mt-2 text-[13px]
                text-[var(--muted)]
              "
            >
              Select another category to view our work.
            </p>

            <button
              type="button"
              onClick={() =>
                handleCategoryChange("All Projects")
              }
              className="
                mt-4 cursor-pointer
                rounded-full border
                border-[var(--zen-gold)]
                px-4 py-2

                text-[12px]
                text-[var(--zen-gold)]

                hover:bg-[var(--zen-gold-soft)]
              "
            >
              View All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
