
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Asterisk,
  ChevronRight,
  ArrowUpRight,
  MessageSquareText,
  Mail,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   CONTACT ACTIONS
======================================== */

const contactActions = [
  {
    title: "Have a Project in Mind?",
    description: "Tell us about your requirements.",
    icon: MessageSquareText,
    href: "#contact-form",
  },
  {
    title: "Want to Know More?",
    description: "Connect directly with our team.",
    icon: Mail,
    href: "#contact-info",
  },
];

/* ========================================
   CONTACT ACTION CARD
======================================== */

function ContactActionCard({
  item,
  index,
  reduceMotion,
}) {
  const Icon = item.icon;

  return (
    <motion.a
      href={item.href}
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 12,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : 0.25 + index * 0.1,
        ease,
      }}
      className="
        group relative
        flex min-w-0
        items-center
        gap-3 sm:gap-4
        rounded-xl
        border border-[var(--border-color)]
        bg-[var(--background)]
        p-3 sm:p-4
        text-left
        transition-colors duration-300
        hover:border-[var(--zen-gold)]
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[var(--zen-gold)]
      "
    >
      {/* Action Icon */}

      <span
        className="
          flex h-8 w-8
          shrink-0 items-center
          justify-center rounded-lg
          bg-[var(--zen-gold-soft)]
          text-[var(--zen-gold)]
          transition-colors duration-300
          group-hover:bg-[var(--zen-gold)]
          group-hover:text-[var(--background)]
        "
      >
        <Icon
          size={17}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </span>

      {/* Action Content */}

      <div className="min-w-0 flex-1">
        <h2
          className="
            text-[13px]
            sm:text-[14px]
            lg:text-[15px]
            font-medium leading-snug
            text-[var(--foreground)]
            transition-colors duration-300
            group-hover:text-[var(--zen-gold)]
          "
        >
          {item.title}
        </h2>

        <span
          className="
            mt-1 block
            text-[11px]
            sm:text-[12px]
            leading-relaxed
            text-[var(--muted)]
          "
        >
          {item.description}
        </span>
      </div>

      {/* Action Arrow */}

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
    </motion.a>
  );
}

/* ========================================
   DECORATIVE ZEN WATERMARK
======================================== */

function HeroWatermark({ reduceMotion }) {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* Large Zen Symbol */}

      <motion.div
        animate={
          reduceMotion
            ? { rotate: 0 }
            : { rotate: 360 }
        }
        transition={{
          duration: reduceMotion ? 0 : 120,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="
          absolute
          -right-[90px] -top-[130px]
          sm:-right-[70px] sm:-top-[160px]
          text-[var(--zen-gold)]
          opacity-[0.055]
        "
      >
        <Asterisk
          strokeWidth={0.7}
          className="
            h-[300px] w-[300px]
            sm:h-[390px] sm:w-[390px]
            lg:h-[450px] lg:w-[450px]
          "
        />
      </motion.div>

      {/* Soft Background Glow */}

      <div
        className="
          absolute
          -right-24 -top-24
          h-64 w-64
          rounded-full
          bg-[var(--zen-gold-soft)]
          blur-[85px]
        "
      />

      {/* Bottom Decorative Rings */}

      <div
        className="
          absolute
          -left-[100px] -bottom-[155px]
          h-[240px] w-[240px]
          rounded-full
          border border-[var(--zen-gold)]
          opacity-[0.08]
        "
      />

      <div
        className="
          absolute
          -left-[120px] -bottom-[175px]
          h-[280px] w-[280px]
          rounded-full
          border border-[var(--zen-gold)]
          opacity-[0.05]
        "
      />

      {/* Subtle Background Grid */}

      <div
        className="
          absolute inset-0
          opacity-[0.025]
          bg-[linear-gradient(to_right,var(--zen-gold)_1px,transparent_1px),linear-gradient(to_bottom,var(--zen-gold)_1px,transparent_1px)]
          bg-size-[28px_28px]
        "
      />
    </div>
  );
}

/* ========================================
   MAIN CONTACT HERO SECTION
======================================== */

export default function ContactHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="
        zen-section relative
        w-full overflow-hidden
        bg-[var(--background)]
        text-[var(--foreground)]
        !py-6 sm:!py-7 lg:!py-8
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
            y: reduceMotion ? 0 : -8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
            ease,
          }}
          className="
            mb-4 sm:mb-5
            flex items-center gap-2
            text-[11px]
            sm:text-[12px]
          "
        >
          <Link
            to="/"
            className="
              text-[var(--muted)]
              transition-colors duration-300
              hover:text-[var(--zen-gold)]
              focus-visible:outline-2
              focus-visible:outline-[var(--zen-gold)]
            "
          >
            Home
          </Link>

          <ChevronRight
            size={13}
            aria-hidden="true"
            className="text-[var(--muted)]"
          />

          <span
            aria-current="page"
            className="
              font-medium
              text-[var(--zen-gold)]
            "
          >
            Contact Us
          </span>
        </motion.nav>

        {/* =====================================
            MAIN HERO PANEL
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
            duration: reduceMotion ? 0 : 0.6,
            ease,
          }}
          className="
            relative isolate
            overflow-hidden
            rounded-[18px]
            sm:rounded-[22px]
            border border-[var(--border-color)]
            bg-[var(--surface)]
            px-4 pt-6 pb-3
            sm:px-6 sm:pt-7 sm:pb-4
            lg:px-8 lg:pt-8
          "
        >

          {/* Decorative Background */}

          <HeroWatermark
            reduceMotion={reduceMotion}
          />

          {/* =====================================
              CENTERED HERO CONTENT
          ===================================== */}

          <div
            className="
              relative mx-auto
              max-w-[700px]
              text-center
            "
          >

            {/* Hero Eyebrow */}

            <div
              className="
                flex items-center
                justify-center gap-2.5
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-px w-5 sm:w-8
                  bg-[var(--zen-gold)]
                "
              />

              <span
                className="
                  text-[10px]
                  sm:text-[11px]
                  font-medium uppercase
                  tracking-[0.16em]
                  text-[var(--zen-gold)]
                "
              >
                Connect With Zen Marketing
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-5 sm:w-8
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* Main H1 Heading */}

            <motion.h1
              id="contact-hero-heading"
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : 0.1,
                ease,
              }}
              className="
                mt-3
                text-[28px]
                sm:text-[34px]
                lg:text-[40px]
                font-semibold
                leading-[1.15]
                tracking-[-0.035em]
                text-[var(--foreground)]
              "
            >
              Big Ideas Start With

              <span
                className="
                  block
                  text-[var(--zen-gold)]
                "
              >
                A Simple Hello.
              </span>
            </motion.h1>

            {/* Hero Description */}

            <motion.p
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : 0.15,
                ease,
              }}
              className="
                mx-auto mt-3
                max-w-[490px]
                text-[13px]
                lg:text-[14px]
                leading-[1.75]
                text-[var(--muted)]
              "
            >
              Tell us about your business and what
              you want to achieve. Our team is ready
              to discuss your ideas and find the
              right digital services for your needs.
            </motion.p>
          </div>

          {/* =====================================
              CONTACT ACTION CARDS
          ===================================== */}

          <div
            className="
              relative mx-auto mt-5
              sm:mt-6
              grid w-full
              max-w-[720px]
              grid-cols-1
              gap-2.5 sm:gap-3
              sm:grid-cols-2
            "
          >
            {contactActions.map((item, index) => (
              <ContactActionCard
                key={item.title}
                item={item}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          {/* =====================================
              BOTTOM BRAND SIGNATURE
          ===================================== */}

          <div
            className="
              relative mt-5
              sm:mt-6
              flex items-center
              justify-center gap-2
              border-t
              border-[var(--border-color)]
              pt-3
            "
          >
            <Asterisk
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
              className="
                shrink-0
                text-[var(--zen-gold)]
              "
            />

            <span
              className="
                text-[9px]
                sm:text-[10px]
                font-medium uppercase
                tracking-[0.14em]
                text-[var(--zen-gold)]
              "
            >
              Your Ideas. Our Attention.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
