
import { motion, useReducedMotion } from "motion/react";
import { MapPin, ArrowUpRight } from "lucide-react";

/* ========================================
   GOOGLE MAP CONFIGURATION
======================================== */

const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3273.8063242280864!2d-111.81436029999999!3d34.861093499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872da1cb6986fa17%3A0xf0d6f8c04cc0c979!2sZen%20Marketing%20LLC!5e0!3m2!1sen!2s!4v1796161409498!5m2!1sen!2s";

const businessUrl =
  "https://maps.app.goo.gl/ctMF6aZzKoAogsvf7";

/* ========================================
   GLOBAL GOOGLE MAP COMPONENT
======================================== */

export default function GoogleMap() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="google-map"
      aria-labelledby="google-map-heading"
      className="
        zen-section
        relative w-full
        bg-[var(--background)]
        text-[var(--foreground)]
        transition-colors duration-300
      "
    >
      {/* Main Container */}

      <div
        className="
          mx-auto w-full
          max-w-[1350px]
          px-5 sm:px-8 lg:px-10
        "
      >
        {/* ========================================
            MAP SECTION HEADER
        ======================================== */}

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
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mb-4 flex w-full
            flex-wrap items-center
            justify-between gap-3
            sm:mb-5
          "
        >
          {/* Location Information */}

          <div className="flex min-w-0 items-center gap-3">
            <div
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-xl
                bg-[var(--zen-gold-soft)]
                text-[var(--zen-gold)]
                sm:h-12 sm:w-12
              "
            >
              <MapPin
                size={23}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <h2
                id="google-map-heading"
                className="
                  text-[16px]
                  font-semibold
                  leading-tight
                  text-[var(--foreground)]
                  sm:text-[20px]
                  lg:text-[22px]
                "
              >
                Find Us on Google Maps
              </h2>

              <p
                className="
                  mt-1 text-[11px]
                  text-[var(--muted)]
                  sm:text-[13px]
                "
              >
                Zen Marketing LLC
              </p>
            </div>
          </div>

          {/* Get Directions Button */}

          <a
            href={businessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex
              shrink-0 items-center
              justify-center gap-2
              whitespace-nowrap
              rounded-full
              border border-[var(--border-color)]
              bg-transparent
              px-3 py-2.5
              text-[11px]
              font-semibold
              text-[var(--foreground)]
              transition-all duration-300
              hover:border-[var(--zen-gold)]
              hover:bg-[var(--zen-gold-soft)]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[var(--zen-gold)]
              sm:px-5 sm:text-[13px]
            "
          >
            Get Directions

            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="
                shrink-0
                text-[var(--zen-gold)]
                transition-transform duration-300
                motion-safe:group-hover:translate-x-0.5
                motion-safe:group-hover:-translate-y-0.5
              "
            />
          </a>
        </motion.div>

        {/* ========================================
            RESPONSIVE GOOGLE MAP
        ======================================== */}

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
            duration: reduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative w-full
            overflow-hidden
            rounded-[18px]
            border border-[var(--border-color)]
            bg-[var(--surface)]
            sm:rounded-[22px]
          "
        >
          <iframe
            src={mapUrl}
            title="Zen Marketing LLC Google Maps Location"
            sandbox="allow-scripts allow-same-origin allow-popups"
            className="
              block w-full
              h-[220px]
              sm:h-[270px]
              lg:h-[300px]
            "
            style={{
              border: 0,
              display: "block",
              width: "100%",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </motion.div>
      </div>
    </section>
  );
}
