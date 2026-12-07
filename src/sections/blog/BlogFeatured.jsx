
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock3 } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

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
      "Understand the factors that influence local search visibility and discover practical ways to improve your online presence.",
    image: "",
    imageAlt: "Local search performance illustration",
    artwork: "seo",
  },
  {
    id: 2,
    title: "How to Make Better Use of Your Google Ads Budget",
    category: "Google Ads",
    date: "2026-12-05",
    readingTime: "6 min read",
    image: "",
    imageAlt: "Google Ads performance illustration",
    artwork: "ads",
  },
  {
    id: 3,
    title: "What Makes a Business Website Work Better?",
    category: "Web Development",
    date: "2026-12-03",
    readingTime: "7 min read",
    image: "",
    imageAlt: "Website development illustration",
    artwork: "website",
  },
  {
    id: 4,
    title: "Building a Social Media Strategy With Purpose",
    category: "Social Media",
    date: "2026-12-01",
    readingTime: "5 min read",
    image: "",
    imageAlt: "Social media network illustration",
    artwork: "social",
  },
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
   ADAPTIVE SVG ARTWORK
======================================== */

function BlogArtwork({ type }) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      aria-hidden="true"
      className="
        h-full w-full
        text-[var(--zen-gold)]
      "
    >
      {/* Background Circles */}

      <g
        stroke="currentColor"
        strokeOpacity=".15"
      >
        <circle cx="200" cy="100" r="90" />
        <circle cx="200" cy="100" r="70" />
        <circle cx="200" cy="100" r="50" />
      </g>

      {/* ==================================
          SEO ARTWORK
      ================================== */}

      {type === "seo" && (
        <>
          <rect
            x="100"
            y="38"
            width="200"
            height="124"
            rx="12"
            fill="var(--blog-art-panel)"
            stroke="currentColor"
            strokeOpacity=".6"
          />

          <path
            d="M100 61H300"
            stroke="currentColor"
            strokeOpacity=".3"
          />

          <g fill="currentColor">
            <circle cx="113" cy="50" r="2" />
            <circle cx="122" cy="50" r="2" />
            <circle cx="131" cy="50" r="2" />
          </g>

          <g
            stroke="currentColor"
            strokeOpacity=".15"
          >
            <path d="M120 85H280M120 105H280M120 125H280" />
            <path d="M150 72V143M190 72V143M230 72V143M270 72V143" />
          </g>

          <path
            d="M125 137L158 113L187 122L228 83L252 98L280 74"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <circle
            cx="228"
            cy="83"
            r="4"
            fill="currentColor"
          />

          <circle
            cx="280"
            cy="74"
            r="4"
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
            x="112"
            y="39"
            width="176"
            height="122"
            rx="12"
            fill="var(--blog-art-panel)"
            stroke="currentColor"
            strokeOpacity=".6"
          />

          <path
            d="M128 140H272"
            stroke="currentColor"
            strokeOpacity=".5"
          />

          {[35, 58, 85].map((height, index) => (
            <rect
              key={index}
              x={137 + index * 45}
              y={140 - height}
              width="27"
              height={height}
              rx="4"
              fill="currentColor"
              fillOpacity={0.15 + index * 0.15}
              stroke="currentColor"
              strokeWidth="1.5"
            />
          ))}

          <path
            d="M138 89L180 68L221 49L260 30"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M245 30H260V45"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}

      {/* ==================================
          WEBSITE ARTWORK
      ================================== */}

      {type === "website" && (
        <>
          <rect
            x="100"
            y="38"
            width="200"
            height="124"
            rx="12"
            fill="var(--blog-art-panel)"
            stroke="currentColor"
            strokeOpacity=".6"
          />

          <path
            d="M100 63H300"
            stroke="currentColor"
            strokeOpacity=".4"
          />

          <g fill="currentColor">
            <circle cx="115" cy="51" r="2" />
            <circle cx="125" cy="51" r="2" />
            <circle cx="135" cy="51" r="2" />
          </g>

          <g
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M175 85L153 109L175 133" />
            <path d="M225 85L247 109L225 133" />
            <path d="M210 79L190 139" />
          </g>
        </>
      )}

      {/* ==================================
          SOCIAL MEDIA ARTWORK
      ================================== */}

      {type === "social" && (
        <>
          <g
            stroke="currentColor"
            strokeOpacity=".5"
            strokeDasharray="4 5"
          >
            <path d="M200 100L200 30" />
            <path d="M200 100L275 65" />
            <path d="M200 100L275 135" />
            <path d="M200 100L200 170" />
            <path d="M200 100L125 135" />
            <path d="M200 100L125 65" />
          </g>

          {[
            [200, 30],
            [275, 65],
            [275, 135],
            [200, 170],
            [125, 135],
            [125, 65],
          ].map(([x, y], index) => (
            <g key={index}>
              <circle
                cx={x}
                cy={y}
                r="15"
                fill="var(--blog-art-panel)"
                stroke="currentColor"
                strokeOpacity=".7"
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
            cx="200"
            cy="100"
            r="29"
            fill="var(--blog-art-panel)"
            stroke="currentColor"
          />

          <path
            d="M200 84V116M186 92L214 108M186 108L214 92"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

/* ========================================
   ADAPTIVE BLOG IMAGE
======================================== */

function BlogImage({ blog, featured = false }) {
  return (
    <div
      className={`
        relative isolate
        overflow-hidden

        bg-[#f4f1e9]
        dark:bg-[#19191f]

        [--blog-art-panel:#fffdf8]
        dark:[--blog-art-panel:#292932]

        transition-colors duration-300

        ${
          featured
            ? "h-[180px] sm:h-[210px] lg:h-[230px]"
            : "h-full min-h-[95px] rounded-lg"
        }
      `}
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

      {/* Actual Image or Demo Artwork */}

      {blog.image ? (
        <img
          src={blog.image}
          alt={blog.imageAlt}
          loading="lazy"
          decoding="async"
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
            transition-transform duration-500
            motion-safe:group-hover:scale-[1.04]
          "
        >
          <BlogArtwork type={blog.artwork} />
        </div>
      )}

      {/* Latest Article Label */}

      {featured && (
        <span
          className="
            absolute left-3 top-3
            rounded-md
            bg-[var(--zen-gold)]
            px-2.5 py-1.5
            text-[9px] sm:text-[10px]
            font-semibold uppercase
            tracking-wider
            text-[var(--background)]
          "
        >
          Latest Article
        </span>
      )}
    </div>
  );
}

/* ========================================
   BLOG METADATA
======================================== */

function BlogMetadata({ blog }) {
  return (
    <div
      className="
        flex flex-wrap
        items-center gap-x-2.5 gap-y-1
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
  );
}

/* ========================================
   MAIN LATEST ARTICLE
======================================== */

function MainArticle({ blog, reduceMotion }) {
  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 15,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        ease,
      }}
      className="
        group flex min-w-0 flex-col
        overflow-hidden
        rounded-[18px]
        border border-[var(--border-color)]
        bg-[var(--surface)]
        transition-colors duration-300
        hover:border-[var(--zen-gold)]
      "
    >
      <BlogImage blog={blog} featured />

      <div
        className="
          flex flex-1 flex-col
          p-3 sm:p-4 lg:p-5
        "
      >
        <BlogMetadata blog={blog} />

        {/* Article Heading */}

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
            <span
              className="
                inline-flex items-center gap-1.5
                text-[10px] sm:text-[11px]
                text-[var(--muted)]
              "
            >
              <Clock3
                size={13}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              {blog.readingTime}
            </span>

            <span
              className="
                inline-flex items-center gap-1.5
                text-[11px] sm:text-[12px]
                font-medium
                text-[var(--zen-gold)]
              "
            >
              Read Full Article

              <ArrowUpRight
                size={15}
                strokeWidth={1.6}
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
   RIGHT SIDE COMPACT ARTICLE
======================================== */

function CompactArticle({
  blog,
  index,
  reduceMotion,
}) {
  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 12,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.1,
        ease,
      }}
      className="
        group grid min-w-0
        grid-cols-[100px_minmax(0,1fr)]
        sm:grid-cols-[110px_minmax(0,1fr)]
        lg:grid-cols-[135px_minmax(0,1fr)]
        xl:grid-cols-[155px_minmax(0,1fr)]
        items-stretch
        gap-2.5 sm:gap-3 lg:gap-4
        overflow-hidden
        rounded-[14px]
        border border-[var(--border-color)]
        bg-[var(--surface)]
        p-2.5 sm:p-3
        transition-colors duration-300
        hover:border-[var(--zen-gold)]
      "
    >
      {/* Article Thumbnail */}

      <BlogImage blog={blog} />

      {/* Article Information */}

      <div
        className="
          flex min-w-0
          flex-col justify-center
          py-1
        "
      >
        <BlogMetadata blog={blog} />

        <h3
          className="
            mt-2
            text-[13px]
            sm:text-[14px]
            lg:text-[15px]
            font-semibold
            leading-[1.4]
            text-[var(--foreground)]
          "
        >
          {blog.title}
        </h3>

        <div
          className="
            mt-2.5
            flex flex-wrap
            items-center
            justify-between
            gap-x-2 gap-y-1.5
          "
        >
          <span
            className="
              inline-flex items-center gap-1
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

          <span
            className="
              inline-flex items-center gap-1
              text-[10px] sm:text-[11px]
              font-medium
              text-[var(--zen-gold)]
            "
          >
            Read Article

            <ArrowUpRight
              size={13}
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
    </motion.article>
  );
}

/* ========================================
   MAIN FEATURED BLOG SECTION
======================================== */

export default function BlogFeatured() {
  const reduceMotion = useReducedMotion();

  // Sort all demo articles by newest date.

  const sortedBlogs = [...demoBlogs].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const latestBlog = sortedBlogs[0];
  const otherBlogs = sortedBlogs.slice(1, 4);

  return (
    <section
      id="blog-featured"
      aria-labelledby="blog-featured-heading"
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
                Fresh From the Journal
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
              id="blog-featured-heading"
              className="
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]
                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
              "
            >
              Worth Your{" "}

              <span className="text-[var(--zen-gold)]">
                Reading Time.
              </span>
            </h2>
          </div>

          <p
            className="
              max-w-[350px]
              text-[13px] lg:text-[14px]
              leading-[1.75]
              text-[var(--muted)]
              sm:text-right
            "
          >
            Our latest insights and perspectives.
          </p>
        </motion.header>

        {/* ==================================
            FEATURED ARTICLES GRID
        ================================== */}

        <div
          className="
            grid grid-cols-1
            items-stretch
            gap-3 sm:gap-4
            md:grid-cols-[1.1fr_1fr]
            lg:gap-5
          "
        >
          {/* LEFT SIDE — LATEST ARTICLE */}

          <MainArticle
            blog={latestBlog}
            reduceMotion={reduceMotion}
          />

          {/* RIGHT SIDE — NEXT THREE ARTICLES */}

          <div
            className="
              grid min-w-0
              grid-rows-3
              gap-2.5 sm:gap-3
            "
          >
            {otherBlogs.map((blog, index) => (
              <CompactArticle
                key={blog.id}
                blog={blog}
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
