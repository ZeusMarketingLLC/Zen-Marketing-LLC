
import { useState, useMemo, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  Search,
  ArrowUpRight,
  Clock3,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
  BookOpen,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];
const ARTICLES_PER_PAGE = 6;

/* ========================================
   DEMO BLOG ARTICLES
======================================== */

const demoBlogs = [
  {
    id: 1,
    title: "What Local Businesses Need to Know About Google Search",
    category: "Local SEO",
    date: "2026-12-07",
    readingTime: "8 min read",
    description:
      "Discover practical ways to improve your local search visibility and connect with nearby customers.",
    image: "",
    artwork: "seo",
  },
  {
    id: 2,
    title: "How to Make Better Use of Your Google Ads Budget",
    category: "Google Ads",
    date: "2026-12-05",
    readingTime: "6 min read",
    description:
      "Make informed advertising decisions and understand where your campaign budget goes.",
    image: "",
    artwork: "ads",
  },
  {
    id: 3,
    title: "What Makes a Business Website Work Better?",
    category: "Web Development",
    date: "2026-12-03",
    readingTime: "7 min read",
    description:
      "Understand the essential features that make business websites useful for their visitors.",
    image: "",
    artwork: "website",
  },
  {
    id: 4,
    title: "Building a Social Media Strategy With Purpose",
    category: "Social Media",
    date: "2026-12-01",
    readingTime: "5 min read",
    description:
      "Connect your content with the right audience and build meaningful online relationships.",
    image: "",
    artwork: "social",
  },
  {
    id: 5,
    title: "Creating a Brand People Can Remember",
    category: "Branding",
    date: "2026-11-28",
    readingTime: "6 min read",
    description:
      "Build a consistent visual identity that reflects your business values and personality.",
    image: "",
    artwork: "branding",
  },
  {
    id: 6,
    title: "The Role of Content in Organic Search",
    category: "SEO",
    date: "2026-11-25",
    readingTime: "8 min read",
    description:
      "Learn how useful website content supports search visibility and answers customer questions.",
    image: "",
    artwork: "seo",
  },
  {
    id: 7,
    title: "Understanding Search Intent in Paid Advertising",
    category: "Google Ads",
    date: "2026-11-22",
    readingTime: "6 min read",
    description:
      "Connect advertising campaigns with the actual needs and interests of your customers.",
    image: "",
    artwork: "ads",
  },
  {
    id: 8,
    title: "Why Mobile Website Performance Matters",
    category: "Web Development",
    date: "2026-11-20",
    readingTime: "5 min read",
    description:
      "Create a better browsing experience for customers who visit your website on mobile.",
    image: "",
    artwork: "website",
  },
  {
    id: 9,
    title: "Finding Your Brand Voice on Social Media",
    category: "Social Media",
    date: "2026-11-18",
    readingTime: "7 min read",
    description:
      "Communicate consistently across social platforms with a voice that reflects your business.",
    image: "",
    artwork: "social",
  },
];

/* ========================================
   BLOG CATEGORIES
======================================== */

const categories = [
  "All Articles",
  "SEO",
  "Local SEO",
  "Google Ads",
  "Web Development",
  "Social Media",
  "Branding",
];

/* ========================================
   DATE FORMATTER
======================================== */

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/* ========================================
   ADAPTIVE BLOG ARTWORK
======================================== */

function BlogArtwork({ type }) {
  return (
    <svg
      viewBox="0 0 240 130"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Decorative Rings */}

      <circle cx="120" cy="65" r="55" opacity=".12" />
      <circle cx="120" cy="65" r="43" opacity=".12" />
      <circle cx="120" cy="65" r="32" opacity=".08" />

      {/* SEO Artwork */}

      {type === "seo" && (
        <>
          <rect
            x="65"
            y="24"
            width="110"
            height="82"
            rx="8"
            fill="var(--blog-art-panel)"
            strokeOpacity=".7"
          />

          <path d="M65 40H175" opacity=".5" />

          <g fill="currentColor" stroke="none">
            <circle cx="73" cy="32" r="1.5" />
            <circle cx="79" cy="32" r="1.5" />
            <circle cx="85" cy="32" r="1.5" />
          </g>

          <path
            d="M77 61H163M77 78H163M95 46V98M120 46V98M145 46V98"
            opacity=".14"
          />

          <path
            d="M77 91L99 72L118 79L142 52L163 62"
            strokeWidth="2"
          />

          <circle
            cx="142"
            cy="52"
            r="3"
            fill="currentColor"
          />
        </>
      )}

      {/* Google Ads Artwork */}

      {type === "ads" && (
        <>
          <rect
            x="65"
            y="24"
            width="110"
            height="82"
            rx="8"
            fill="var(--blog-art-panel)"
            strokeOpacity=".7"
          />

          <path d="M75 97H165" />

          {[20, 36, 54].map((height, index) => (
            <rect
              key={index}
              x={79 + index * 31}
              y={92 - height}
              width="18"
              height={height}
              rx="3"
              fill="currentColor"
              fillOpacity={0.1 + index * 0.13}
            />
          ))}

          <path
            d="M82 56L111 42L140 32L160 18"
            strokeWidth="1.7"
          />

          <path
            d="M150 18H160V28"
            strokeWidth="1.7"
          />
        </>
      )}

      {/* Website Artwork */}

      {type === "website" && (
        <>
          <rect
            x="60"
            y="24"
            width="120"
            height="82"
            rx="8"
            fill="var(--blog-art-panel)"
            strokeOpacity=".7"
          />

          <path d="M60 40H180" />

          <g fill="currentColor" stroke="none">
            <circle cx="69" cy="32" r="1.5" />
            <circle cx="75" cy="32" r="1.5" />
            <circle cx="81" cy="32" r="1.5" />
          </g>

          <path
            d="M101 55L86 68L101 81M139 55L154 68L139 81M126 52L114 84"
            strokeWidth="1.8"
          />
        </>
      )}

      {/* Social Media Artwork */}

      {type === "social" && (
        <>
          <path
            d="M120 28L77 98H163Z"
            opacity=".5"
            strokeDasharray="4 4"
          />

          <path
            d="M120 65V28M120 65L77 98M120 65L163 98"
            opacity=".4"
          />

          {[
            [120, 28],
            [77, 98],
            [163, 98],
          ].map(([x, y], index) => (
            <g key={index}>
              <circle
                cx={x}
                cy={y}
                r="16"
                fill="var(--blog-art-panel)"
              />

              <circle
                cx={x}
                cy={y}
                r="4"
                fill="currentColor"
              />
            </g>
          ))}

          <circle
            cx="120"
            cy="65"
            r="18"
            fill="var(--blog-art-panel)"
          />

          <path
            d="M120 55V75M111 60L129 70M111 70L129 60"
            strokeWidth="1.8"
          />
        </>
      )}

      {/* Branding Artwork */}

      {type === "branding" && (
        <>
          <circle
            cx="105"
            cy="51"
            r="29"
            fill="currentColor"
            fillOpacity=".05"
          />

          <circle
            cx="135"
            cy="51"
            r="29"
            fill="currentColor"
            fillOpacity=".08"
          />

          <circle
            cx="120"
            cy="81"
            r="29"
            fill="currentColor"
            fillOpacity=".12"
          />

          <circle
            cx="120"
            cy="61"
            r="9"
            fill="var(--blog-art-panel)"
          />
        </>
      )}
    </svg>
  );
}

/* ========================================
   ADAPTIVE BLOG IMAGE
======================================== */

function BlogImage({ blog }) {
  const [failedImage, setFailedImage] = useState(null);

  const showImage =
    Boolean(blog.image) && failedImage !== blog.image;

  return (
    <div
      className="
        relative isolate
        h-[150px]
        sm:h-[165px]
        lg:h-[180px]
        overflow-hidden

        bg-[#f4f1e9]
        dark:bg-[#19191f]

        [--blog-art-panel:#fffdf8]
        dark:[--blog-art-panel:#292932]

        text-[var(--zen-gold)]
        transition-colors duration-300
      "
    >
      {/* Adaptive Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-[radial-gradient(circle,var(--zen-gold-soft),transparent_75%)]
        "
      />

      {/* Actual Image or SVG Artwork */}

      {showImage ? (
        <img
          src={blog.image}
          alt={blog.title}
          loading="lazy"
          decoding="async"
          onError={() => setFailedImage(blog.image)}
          className="
            h-full w-full
            object-cover
            transition-transform duration-500
            motion-safe:group-hover:scale-[1.04]
          "
        />
      ) : (
        <div
          className="
            absolute inset-0
            flex items-center justify-center
            p-2
            transition-transform duration-500
            motion-safe:group-hover:scale-[1.05]
          "
        >
          <BlogArtwork type={blog.artwork} />
        </div>
      )}
    </div>
  );
}

/* ========================================
   BLOG ARTICLE CARD
======================================== */

function BlogCard({ blog, index, reduceMotion }) {
  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 12,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : index * 0.05,
        ease,
      }}
      className="
        group flex min-w-0
        flex-col overflow-hidden
        rounded-[14px] sm:rounded-[16px]
        border border-[var(--border-color)]
        bg-[var(--surface)]
        transition-colors duration-300
        hover:border-[var(--zen-gold)]
      "
    >
      {/* Article Image */}

      <BlogImage blog={blog} />

      {/* Article Content */}

      <div
        className="
          flex flex-1 flex-col
          p-3 sm:p-4 lg:p-5
        "
      >
        {/* Category & Date */}

        <div
          className="
            flex flex-wrap items-center
            gap-x-2.5 gap-y-1
          "
        >
          <span
            className="
              text-[9px] sm:text-[10px]
              font-semibold uppercase
              tracking-wider
              text-[var(--zen-gold)]
            "
          >
            {blog.category}
          </span>

          <span
            aria-hidden="true"
            className="
              h-1 w-1 rounded-full
              bg-[var(--muted)]
              opacity-50
            "
          />

          <time
            dateTime={blog.date}
            className="
              text-[10px] sm:text-[11px]
              text-[var(--muted)]
            "
          >
            {formatDate(blog.date)}
          </time>
        </div>

        {/* Article Title */}

        <h3
          className="
            mt-2.5
            text-[15px]
            sm:text-[16px]
            lg:text-[17px]
            font-semibold
            leading-[1.4]
            text-[var(--foreground)]
          "
        >
          {blog.title}
        </h3>

        {/* Article Description */}

        <p
          className="
            mt-2
            text-[13px] lg:text-[14px]
            leading-[1.75]
            line-clamp-3
            text-[var(--muted)]
          "
        >
          {blog.description}
        </p>

        {/* Article Footer */}

        <div className="mt-auto pt-4">
          <div
            className="
              flex flex-wrap
              items-center justify-between
              gap-2
              border-t
              border-[var(--border-color)]
              pt-3
            "
          >
            {/* Reading Time */}

            <span
              className="
                inline-flex items-center gap-1.5
                text-[10px] sm:text-[11px]
                text-[var(--muted)]
              "
            >
              <Clock3
                size={12}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              {blog.readingTime}
            </span>

            {/* Demo Article Link */}

            <span
              className="
                inline-flex items-center gap-1.5
                text-[11px] sm:text-[12px]
                font-medium
                text-[var(--zen-gold)]
              "
            >
              Read Article

              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ========================================
   EMPTY SEARCH RESULTS
======================================== */

function EmptyResults({ onReset }) {
  return (
    <div
      className="
        flex flex-col
        items-center justify-center
        rounded-[16px]
        border border-dashed
        border-[var(--border-color)]
        bg-[var(--surface)]
        px-4 py-10 sm:py-12
        text-center
      "
    >
      <span
        className="
          flex h-12 w-12
          items-center justify-center
          rounded-xl
          bg-[var(--zen-gold-soft)]
          text-[var(--zen-gold)]
        "
      >
        <BookOpen
          size={23}
          strokeWidth={1.4}
          aria-hidden="true"
        />
      </span>

      <h3
        className="
          mt-3
          text-[15px] sm:text-[16px]
          font-semibold
        "
      >
        No Articles Found
      </h3>

      <p
        className="
          mt-2
          text-[13px]
          text-[var(--muted)]
        "
      >
        Try a different search or select another category.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="
          mt-4 cursor-pointer
          rounded-full
          border border-[var(--zen-gold)]
          px-4 py-2
          text-[11px] sm:text-[12px]
          font-medium
          text-[var(--zen-gold)]
          transition-colors duration-300
          hover:bg-[var(--zen-gold-soft)]
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-[var(--zen-gold)]
        "
      >
        Reset Filters
      </button>
    </div>
  );
}

/* ========================================
   PAGINATION BUTTON
======================================== */

function PaginationButton({
  children,
  active = false,
  disabled = false,
  onClick,
  label,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`
        flex h-8 min-w-8
        sm:h-9 sm:min-w-9
        items-center justify-center
        rounded-lg border
        px-2
        text-[12px]
        font-medium
        transition-colors duration-300

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[var(--zen-gold)]

        disabled:cursor-not-allowed
        disabled:opacity-35

        ${
          active
            ? `
              border-[var(--zen-gold)]
              bg-[var(--zen-gold)]
              text-[var(--background)]
            `
            : `
              border-[var(--border-color)]
              bg-[var(--surface)]
              text-[var(--muted)]
              enabled:cursor-pointer
              enabled:hover:border-[var(--zen-gold)]
              enabled:hover:text-[var(--zen-gold)]
            `
        }
      `}
    >
      {children}
    </button>
  );
}

/* ========================================
   MAIN BLOG CATEGORIES SECTION
======================================== */

export default function BlogCategories() {
  const reduceMotion = useReducedMotion();

  const resultsRef = useRef(null);

  const [activeCategory, setActiveCategory] =
    useState("All Articles");

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  /* ======================================
     SEARCH, FILTER AND DATE SORTING
  ====================================== */

  const filteredBlogs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return demoBlogs
      .filter((blog) => {
        const matchesCategory =
          activeCategory === "All Articles" ||
          blog.category === activeCategory;

        const searchableContent = [
          blog.title,
          blog.category,
          blog.description,
        ]
          .join(" ")
          .toLowerCase();

        const matchesSearch =
          searchableContent.includes(query);

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        const firstDate = new Date(a.date).getTime();
        const secondDate = new Date(b.date).getTime();

        return sortOrder === "newest"
          ? secondDate - firstDate
          : firstDate - secondDate;
      });
  }, [activeCategory, searchQuery, sortOrder]);

  /* ======================================
     PAGINATION
  ====================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBlogs.length / ARTICLES_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const startIndex =
    (safePage - 1) * ARTICLES_PER_PAGE;

  const visibleBlogs = filteredBlogs.slice(
    startIndex,
    startIndex + ARTICLES_PER_PAGE
  );

  /* ======================================
     FILTER HANDLERS
  ====================================== */

  function handleCategoryChange(category) {
    setActiveCategory(category);
    setCurrentPage(1);
  }

  function handleSearchChange(value) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handleSortChange(value) {
    setSortOrder(value);
    setCurrentPage(1);
  }

  function resetFilters() {
    setSearchQuery("");
    setActiveCategory("All Articles");
    setSortOrder("newest");
    setCurrentPage(1);
  }

  function handlePageChange(page) {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    resultsRef.current?.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  }

  return (
    <section
      id="blog-categories"
      aria-labelledby="blog-categories-heading"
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
            SECTION HEADER & SEARCH BAR
        ================================== */}

        <motion.header
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 12,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease,
          }}
          className="
            mb-4 sm:mb-5
            flex flex-col gap-3
            sm:flex-row
            sm:items-end
            sm:justify-between
            sm:gap-6
          "
        >
          <div>
            {/* Section Eyebrow */}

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
                The Knowledge Collection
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
              id="blog-categories-heading"
              className="
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]
                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
              "
            >
              Find What{" "}

              <span className="text-[var(--zen-gold)]">
                Inspires You.
              </span>
            </h2>
          </div>

          {/* Working Search Bar */}

          <div
            role="search"
            aria-label="Search blog articles"
            className="
              flex min-h-10
              w-full sm:w-[260px] lg:w-[290px]
              shrink-0 items-center gap-2.5
              rounded-lg
              border border-[var(--border-color)]
              bg-[var(--surface)]
              px-3 py-2
              transition-colors duration-300
              focus-within:border-[var(--zen-gold)]
            "
          >
            <Search
              size={17}
              strokeWidth={1.6}
              aria-hidden="true"
              className="
                shrink-0
                text-[var(--zen-gold)]
              "
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) =>
                handleSearchChange(event.target.value)
              }
              placeholder="Search articles..."
              aria-label="Search articles"
              className="
                min-w-0 flex-1
                bg-transparent
                text-[13px] lg:text-[14px]
                text-[var(--foreground)]
                placeholder:text-[var(--muted)]
                outline-none
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="Clear search"
                className="
                  shrink-0 cursor-pointer
                  rounded-sm
                  text-[var(--muted)]
                  hover:text-[var(--zen-gold)]
                  focus-visible:outline-2
                  focus-visible:outline-[var(--zen-gold)]
                "
              >
                <X size={15} strokeWidth={1.6} />
              </button>
            )}
          </div>
        </motion.header>

        {/* ==================================
            CATEGORY FILTER BUTTONS
        ================================== */}

        <div
          role="group"
          aria-label="Filter articles by category"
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
                  inline-flex
                  min-h-8
                  cursor-pointer
                  items-center justify-center
                  rounded-full border
                  px-3 py-1.5
                  sm:px-4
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
                        bg-[var(--zen-gold)]
                        text-[var(--background)]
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
                {category}
              </button>
            );
          })}
        </div>

        {/* ==================================
            RESULTS COUNT & SORTING
        ================================== */}

        <div
          ref={resultsRef}
          className="
            flex flex-wrap
            items-center justify-between
            gap-2
            py-3 sm:py-4
            scroll-mt-28
          "
        >
          {/* Results Counter */}

          <span
            aria-live="polite"
            className="
              text-[11px] sm:text-[12px]
              text-[var(--muted)]
            "
          >
            <span
              className="
                font-medium
                text-[var(--foreground)]
              "
            >
              {filteredBlogs.length}
            </span>

            {" "}

            {filteredBlogs.length === 1
              ? "article found"
              : "articles found"}
          </span>

          {/* Date Sorting */}

          <div
            className="
              relative flex
              items-center
            "
          >
            <select
              value={sortOrder}
              onChange={(event) =>
                handleSortChange(event.target.value)
              }
              aria-label="Sort articles by publication date"
              className="
                cursor-pointer
                appearance-none
                rounded-md
                border border-[var(--border-color)]
                bg-[var(--surface)]
                pl-3 pr-8 py-1.5
                text-[11px] sm:text-[12px]
                text-[var(--muted)]
                outline-none
                focus:border-[var(--zen-gold)]
              "
            >
              <option value="newest">
                Newest First
              </option>

              <option value="oldest">
                Oldest First
              </option>
            </select>

            <ChevronDown
              size={13}
              strokeWidth={1.6}
              aria-hidden="true"
              className="
                pointer-events-none
                absolute right-2.5
                text-[var(--zen-gold)]
              "
            />
          </div>
        </div>

        {/* ==================================
            BLOG ARTICLES GRID
        ================================== */}

        {visibleBlogs.length > 0 ? (
          <div
            className="
              grid grid-cols-1
              gap-3
              sm:grid-cols-2
              sm:gap-4
              lg:grid-cols-3
              lg:gap-5
            "
          >
            {visibleBlogs.map((blog, index) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        ) : (
          <EmptyResults onReset={resetFilters} />
        )}

        {/* ==================================
            PAGINATION
        ================================== */}

        {totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="
              mt-5 sm:mt-6
              flex flex-wrap
              items-center justify-center
              gap-2
            "
          >
            {/* Previous Page */}

            <PaginationButton
              label="Previous page"
              disabled={safePage === 1}
              onClick={() =>
                handlePageChange(safePage - 1)
              }
            >
              <ChevronLeft
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </PaginationButton>

            {/* Page Numbers */}

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <PaginationButton
                key={page}
                label={`Page ${page}`}
                active={safePage === page}
                onClick={() =>
                  handlePageChange(page)
                }
              >
                {page}
              </PaginationButton>
            ))}

            {/* Next Page */}

            <PaginationButton
              label="Next page"
              disabled={safePage === totalPages}
              onClick={() =>
                handlePageChange(safePage + 1)
              }
            >
              <ChevronRight
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </PaginationButton>
          </nav>
        )}

        {/* Bottom Article Counter */}

        {filteredBlogs.length > 0 && (
          <div
            className="
              mt-3
              text-center
              text-[10px] sm:text-[11px]
              text-[var(--muted)]
            "
          >
            Showing {startIndex + 1}–
            {Math.min(
              startIndex + ARTICLES_PER_PAGE,
              filteredBlogs.length
            )}

            {" of "}

            {filteredBlogs.length} articles
          </div>
        )}
      </div>
    </section>
  );
}
