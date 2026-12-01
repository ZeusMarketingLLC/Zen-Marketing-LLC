
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Clock3,
  ImageIcon,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState } from "react";

/* ========================================
   TEMPORARY BLOG DATA
======================================== */

const blogs = [
  {
    id: 1,
    category: "Local SEO",
    title: "Why Local SEO Matters for Small Businesses",
    description:
      "Discover how local search connects businesses with nearby customers and creates new opportunities for growth.",
    image: "/images/blogs/local-seo.webp",
    alt: "Local SEO performance analytics",
    readTime: "5 min read",
  },
  {
    id: 2,
    category: "Google Ads",
    title: "Where Does Your Advertising Budget Go?",
    description:
      "Understand what happens behind your paid advertising campaigns and how your budget supports business goals.",
    image: "/images/blogs/google-ads.webp",
    alt: "Google Ads campaign performance",
    readTime: "6 min read",
  },
  {
    id: 3,
    category: "Web Development",
    title: "Signs Your Business Needs a New Website",
    description:
      "Recognize when your website needs a fresh approach to support customer experience and business growth.",
    image: "/images/blogs/website-development.webp",
    alt: "Responsive website development",
    readTime: "4 min read",
  },
];

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   BLOG CARD
======================================== */

function BlogCard({ blog, index, reduceMotion }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 20 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : index * 0.1,
        ease,
      }}
      className="
        group relative
        flex h-full min-w-0
        flex-col overflow-hidden

        rounded-[18px]
        border border-[var(--border-color)]
        bg-[var(--surface)]

        transition-all duration-300

        hover:border-[var(--zen-gold)]
        motion-safe:hover:-translate-y-1
      "
    >
      {/* BLOG IMAGE */}

      <div
        className="
          relative w-full
          aspect-[16/9]
          overflow-hidden

          bg-[var(--zen-gold-soft)]
        "
      >
        {!imageFailed ? (
          <img
            src={blog.image}
            alt={blog.alt}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="
              block h-full w-full
              object-cover

              transition-transform duration-700
              motion-safe:group-hover:scale-105
            "
          />
        ) : (
          <div
            className="
              absolute inset-0
              flex items-center justify-center
              text-[var(--zen-gold)]
            "
          >
            <ImageIcon
              size={42}
              strokeWidth={1.2}
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      {/* BLOG CONTENT */}

      <div
        className="
          flex flex-1 flex-col
          p-4 sm:p-5 lg:p-6
        "
      >
        {/* CATEGORY AND READING TIME */}

        <div
          className="
            mb-3 flex flex-wrap
            items-center justify-between
            gap-2
          "
        >
          <span
            className="
              text-[11px] font-semibold
              text-[var(--zen-gold)]

              sm:text-[12px]
            "
          >
            {blog.category}
          </span>

          <span
            className="
              inline-flex items-center gap-1.5
              whitespace-nowrap

              text-[11px]
              text-[var(--muted)]

              sm:text-[12px]
            "
          >
            <Clock3
              size={13}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            {blog.readTime}
          </span>
        </div>

        {/* BLOG TITLE */}

        <h3
          className="
            mb-3
            text-[17px] font-semibold
            leading-[1.45]

            text-[var(--foreground)]

            sm:text-[18px]
            lg:text-[20px]

            transition-colors duration-300
            group-hover:text-[var(--zen-gold)]
          "
        >
          {blog.title}
        </h3>

        {/* BLOG DESCRIPTION */}

        <p
          className="
            mb-5
            text-[13px]
            leading-[1.75]

            text-[var(--muted)]

            sm:text-[14px]
          "
        >
          {blog.description}
        </p>

        {/* BLOG CARD FOOTER */}

        <div
          className="
            mt-auto
            border-t border-[var(--border-color)]
            pt-4
          "
        >
          <Link
            to="/blog"
            aria-label={`Visit blog for ${blog.title}`}
            className="
              group/link flex w-full
              items-center justify-between
              gap-3 rounded-lg

              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[var(--zen-gold)]
            "
          >
            <span
              className="
                text-[12px] font-semibold
                text-[var(--foreground)]

                sm:text-[13px]
              "
            >
              Read Article
            </span>

            <span
              className="
                flex h-9 w-9
                min-h-9 min-w-9
                shrink-0

                items-center justify-center
                rounded-full

                bg-[var(--zen-gold-soft)]
                text-[var(--zen-gold)]

                transition-all duration-300

                group-hover/link:bg-[var(--zen-gold)]
                group-hover/link:text-white

                dark:group-hover/link:text-[#171717]
              "
            >
              <ArrowUpRight
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
                className="
                  transition-transform duration-300

                  motion-safe:group-hover/link:translate-x-0.5
                  motion-safe:group-hover/link:-translate-y-0.5
                "
              />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/* ========================================
   HOME BLOGS SECTION
======================================== */

export default function HomeBlogs() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="latest-blogs"
      aria-labelledby="home-blogs-heading"
      className="
        zen-section
        relative isolate
        w-full overflow-hidden

        bg-[var(--background)]
        text-[var(--foreground)]

        transition-colors duration-300
      "
    >
      {/* GLOBAL WIDTH CONTAINER */}

      <div
        className="
          relative z-10
          mx-auto w-full
          max-w-[1350px]

          px-5 sm:px-8 lg:px-10
        "
      >
        {/* SECTION HEADER */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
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
            mx-auto mb-6
            max-w-[800px]
            text-center

            sm:mb-8
            lg:mb-9
          "
        >
          {/* EYEBROW */}

          <div
            className="
              mb-3 flex
              items-center justify-center
              gap-2.5
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-5
                bg-[var(--zen-gold)]
                sm:w-7
              "
            />

            <span
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.18em]

                text-[var(--zen-gold)]

                sm:text-[11px]
              "
            >
              Insights & Ideas
            </span>

            <span
              aria-hidden="true"
              className="
                h-px w-5
                bg-[var(--zen-gold)]
                sm:w-7
              "
            />
          </div>

          {/* MAIN HEADING */}

          <h2
            id="home-blogs-heading"
            className="
              text-[22px] font-semibold
              leading-[1.3] tracking-tight

              sm:text-[26px]
              lg:text-[30px]
            "
          >
            Fresh Perspectives.{" "}

            <span className="text-[var(--zen-gold)]">
              Smarter Decisions.
            </span>
          </h2>

          {/* SECTION DESCRIPTION */}

          <p
            className="
              mx-auto mt-3
              max-w-[650px]

              text-[13px] leading-relaxed
              text-[var(--muted)]

              sm:text-[14px]
              lg:text-[15px]
            "
          >
            Practical marketing insights to help
            your business move forward.
          </p>
        </motion.div>

        {/* RESPONSIVE BLOG GRID */}

        <div
          className="
            grid w-full min-w-0
            grid-cols-1
            items-stretch

            gap-4

            sm:grid-cols-2
            sm:gap-5

            lg:grid-cols-3
            lg:gap-6
          "
        >
          {blogs.map((blog, index) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        {/* VIEW ALL ARTICLES BUTTON */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 15 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease,
          }}
          className="
            mt-6 flex
            items-center justify-center

            sm:mt-8
          "
        >
          <Link
            to="/blog"
            className="
              group inline-flex
              items-center justify-center
              gap-3

              rounded-full
              bg-[#171717]

              px-6 py-3

              text-[13px] font-semibold
              text-white

              dark:bg-[var(--zen-gold)]
              dark:text-[#171717]

              transition-all duration-300

              hover:opacity-90
              motion-safe:hover:-translate-y-0.5

              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[var(--zen-gold)]

              sm:text-[14px]
            "
          >
            View All Articles

            <ArrowUpRight
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="
                shrink-0
                transition-transform duration-300

                motion-safe:group-hover:translate-x-0.5
                motion-safe:group-hover:-translate-y-0.5
              "
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
