
import { Link } from "react-router-dom";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  MapPin,
  ArrowUpRight,
  Asterisk,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   SERVICE AREAS DATA
======================================== */

const areas = [
  {
    name: "Sedona, AZ",
    slug: "sedona-az",
    description:
      "Connect with local customers through thoughtful digital marketing strategies.",
  },
  {
    name: "Flagstaff, AZ",
    slug: "flagstaff-az",
    description:
      "Build your online presence and reach relevant local audiences.",
  },
  {
    name: "Cottonwood, AZ",
    slug: "cottonwood-az",
    description:
      "Reach potential customers through targeted search and advertising strategies.",
  },
  {
    name: "Camp Verde, AZ",
    slug: "camp-verde-az",
    description:
      "Strengthen your brand with digital solutions for your local market.",
  },
  {
    name: "Prescott, AZ",
    slug: "prescott-az",
    description:
      "Improve online visibility and create new opportunities for business growth.",
  },
  {
    name: "Village of Oak Creek, AZ",
    slug: "village-of-oak-creek-az",
    description:
      "Connect your business with customers through focused local marketing.",
  },
  {
    name: "Phoenix, AZ",
    slug: "phoenix-az",
    description:
      "Stand out in a competitive market with focused digital strategies.",
  },
  {
    name: "Scottsdale, AZ",
    slug: "scottsdale-az",
    description:
      "Build a distinctive brand presence through creative marketing solutions.",
  },
  {
    name: "Tempe, AZ",
    slug: "tempe-az",
    description:
      "Connect with active audiences through relevant digital marketing campaigns.",
  },
  {
    name: "Mesa, AZ",
    slug: "mesa-az",
    description:
      "Expand your online reach with strategies built for local businesses.",
  },
  {
    name: "Chandler, AZ",
    slug: "chandler-az",
    description:
      "Support business growth through targeted advertising and digital development.",
  },
  {
    name: "Tucson, AZ",
    slug: "tucson-az",
    description:
      "Build stronger customer connections with practical digital marketing solutions.",
  },
  {
    name: "San Diego, CA",
    slug: "san-diego-ca",
    description:
      "Create meaningful brand experiences and reach your ideal customers.",
  },
  {
    name: "Los Angeles, CA",
    slug: "los-angeles-ca",
    description:
      "Strengthen your digital presence within a diverse and competitive market.",
  },
  {
    name: "Houston, TX",
    slug: "houston-tx",
    description:
      "Reach new audiences with focused marketing and creative digital solutions.",
  },
  {
    name: "Dallas, TX",
    slug: "dallas-tx",
    description:
      "Support your business ambitions with strategic advertising and online visibility.",
  },
  {
    name: "Atlanta, GA",
    slug: "atlanta-ga",
    description:
      "Connect your brand with local audiences through purposeful digital campaigns.",
  },
  {
    name: "Baltimore, MD",
    slug: "baltimore-md",
    description:
      "Build recognition and attract potential customers through local digital strategies.",
  },
  {
    name: "New York, NY",
    slug: "new-york-ny",
    description:
      "Develop a distinctive online presence within a highly competitive market.",
  },
  {
    name: "Miami, FL",
    slug: "miami-fl",
    description:
      "Connect with diverse audiences through creative and targeted digital marketing.",
  },
];

/* ========================================
   PUBLISHED AREA PAGES

   Add slugs here when individual
   area pages and routes are ready.
======================================== */

const publishedAreas = new Set([
  // "sedona-az",
  // "flagstaff-az",
]);

/* ========================================
   INDIVIDUAL AREA CARD
======================================== */

function AreaCard({ area }) {
  const isPublished = publishedAreas.has(area.slug);

  const cardClasses = `
    group relative isolate

    flex h-full min-h-[155px]
    sm:min-h-[165px]
    lg:min-h-[175px]

    flex-col

    overflow-hidden

    rounded-[12px]
    sm:rounded-[14px]
    lg:rounded-[16px]

    border border-[var(--border-color)]

    bg-[var(--surface)]

    p-4 sm:p-5 lg:p-6

    transition-all duration-300

    hover:border-[var(--zen-gold)]/60

    hover:shadow-[0_8px_30px_var(--zen-gold-soft)]

    motion-safe:hover:-translate-y-1

    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-[var(--zen-gold)]
  `;

  const cardContent = (
    <>

      {/* ========================================
          GOLDEN HOVER BACKGROUND
      ======================================== */}

      <div
        aria-hidden="true"

        className="
          pointer-events-none

          absolute inset-0 -z-10

          bg-[radial-gradient(ellipse_at_top_right,var(--zen-gold-soft),transparent_75%)]

          opacity-0

          transition-opacity duration-500

          group-hover:opacity-100
        "
      />

      {/* ========================================
          DECORATIVE ZEN WATERMARK
      ======================================== */}

      <Asterisk
        aria-hidden="true"

        strokeWidth={0.7}

        className="
          pointer-events-none

          absolute -right-8 -bottom-10 -z-10

          h-[135px] w-[135px]

          lg:h-[160px] lg:w-[160px]

          text-[var(--zen-gold)]

          opacity-0

          transition-all duration-700

          group-hover:opacity-[0.07]

          motion-safe:group-hover:rotate-45
        "
      />

      {/* ========================================
          CARD TOP ROW
      ======================================== */}

      <div
        className="
          relative flex w-full

          items-center justify-between

          gap-3
        "
      >

        {/* LOCATION ICON */}

        <div
          className="
            flex shrink-0

            items-center justify-center

            h-9 w-9

            sm:h-10 sm:w-10

            lg:h-11 lg:w-11

            rounded-[10px]
            lg:rounded-[12px]

            border border-transparent

            bg-[var(--zen-gold-soft)]

            text-[var(--zen-gold)]

            transition-colors duration-300

            group-hover:border-[var(--zen-gold)]/30
          "
        >

          <MapPin
            strokeWidth={1.5}
            aria-hidden="true"

            className="
              h-[18px] w-[18px]

              sm:h-5 sm:w-5

              lg:h-[22px] lg:w-[22px]

              transition-transform duration-300

              motion-safe:group-hover:-translate-y-0.5
            "
          />

        </div>

        {/* NAVIGATION ARROW */}

        {isPublished && (
          <ArrowUpRight
            size={19}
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

      {/* ========================================
          AREA NAME
      ======================================== */}

      <h3
        className="
          relative mt-4

          text-[15px]
          sm:text-[16px]
          lg:text-[17px]

          font-semibold

          leading-[1.4]

          text-[var(--foreground)]

          transition-colors duration-300

          group-hover:text-[var(--zen-gold)]
        "
      >
        {area.name}
      </h3>

      {/* ========================================
          SHORT AREA DESCRIPTION
      ======================================== */}

      <p
        className="
          relative mt-2

          text-[13px]
          lg:text-[14px]

          leading-[1.7]

          text-[var(--muted)]
        "
      >
        {area.description}
      </p>

      {/* ========================================
          ANIMATED BOTTOM ACCENT
      ======================================== */}

      <span
        aria-hidden="true"

        className="
          pointer-events-none

          absolute bottom-0 left-5 right-5

          h-px

          origin-left scale-x-0

          bg-linear-to-r

          from-[var(--zen-gold)]
          to-transparent

          transition-transform duration-500

          group-hover:scale-x-100
        "
      />

    </>
  );

  if (isPublished) {
    return (
      <Link
        to={`/areas/${area.slug}`}
        aria-label={`Digital Marketing Agency ${area.name}`}
        className={cardClasses}
      >
        {cardContent}
      </Link>
    );
  }

  return (
    <article className={cardClasses}>
      {cardContent}
    </article>
  );
}

/* ========================================
   MAIN SERVICE AREAS SECTION
======================================== */

export default function AreasList() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 16,
    },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.65,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section
      id="service-areas"

      aria-labelledby="service-areas-heading"

      className="
        zen-section relative w-full

        overflow-hidden scroll-mt-28

        bg-[var(--background)]

        text-[var(--foreground)]

        py-6! sm:py-7! lg:py-8!
      "
    >

      {/* ========================================
          MAIN CONTAINER
      ======================================== */}

      <div
        className="
          mx-auto w-full max-w-[1350px]

          px-5 sm:px-8 lg:px-10
        "
      >

        {/* ========================================
            SECTION HEADING
        ======================================== */}

        <motion.div
          {...reveal()}

          className="
            mx-auto

            flex max-w-[700px]

            flex-col items-center

            text-center

            mb-6 sm:mb-7 lg:mb-9
          "
        >

          {/* SECTION EYEBROW */}

          <div
            className="
              flex items-center justify-center

              gap-2.5 sm:gap-3

              text-[var(--zen-gold)]
            "
          >

            <span
              aria-hidden="true"

              className="
                h-px w-5 sm:w-8

                shrink-0

                bg-[var(--zen-gold)]/60
              "
            />

            <span
              className="
                text-[10px] sm:text-[11px]

                font-medium uppercase

                tracking-[0.16em]
              "
            >
              Explore Our Service Areas
            </span>

            <span
              aria-hidden="true"

              className="
                h-px w-5 sm:w-8

                shrink-0

                bg-[var(--zen-gold)]/60
              "
            />

          </div>

          {/* MAIN HEADING */}

          <h2
            id="service-areas-heading"

            className="
              mt-3 sm:mt-4

              text-[20px]
              sm:text-[22px]
              lg:text-[26px]

              font-semibold

              leading-[1.3]

              tracking-[-0.025em]

              text-[var(--foreground)]
            "
          >
            Find Your Market.

            <span
              className="
                block

                text-[var(--zen-gold)]
              "
            >
              Discover Your Opportunities.
            </span>

          </h2>

          {/* SECTION DESCRIPTION */}

          <p
            className="
              mx-auto mt-3

              max-w-[510px]

              text-[13px]
              lg:text-[14px]

              leading-[1.8]

              text-[var(--muted)]
            "
          >
            Discover digital marketing services
            tailored to your local business market.
          </p>

        </motion.div>

        {/* ========================================
            SERVICE AREAS GRID

            MOBILE  — 1 COLUMN
            TABLET  — 2 COLUMNS
            DESKTOP — 3 COLUMNS
        ======================================== */}

        <div
          className="
            grid grid-cols-1

            sm:grid-cols-2

            lg:grid-cols-3

            gap-3 sm:gap-4 lg:gap-5
          "
        >

          {areas.map((area, index) => (

            <motion.div
              key={area.slug}

              {...reveal((index % 3) * 0.09)}

              className="
                h-full min-w-0
              "
            >

              <AreaCard area={area} />

            </motion.div>

          ))}

        </div>

        {/* ========================================
            BOTTOM BRAND SIGNATURE
        ======================================== */}

        <motion.div
          {...reveal(0.1)}

          className="
            mt-6 sm:mt-7 lg:mt-8

            flex flex-wrap

            items-center justify-between

            gap-3

            border-t

            border-[var(--border-color)]

            pt-4 sm:pt-5
          "
        >

          <span
            className="
              text-[9px] sm:text-[10px]

              font-medium uppercase

              tracking-[0.12em]

              text-[var(--muted)]
            "
          >
            Your Market. Our Expertise.
          </span>

          <div
            className="
              flex items-center gap-2

              text-[var(--zen-gold)]
            "
          >

            <Asterisk
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span
              className="
                text-[9px] sm:text-[10px]

                font-medium uppercase

                tracking-[0.12em]
              "
            >
              Zen Marketing LLC
            </span>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
