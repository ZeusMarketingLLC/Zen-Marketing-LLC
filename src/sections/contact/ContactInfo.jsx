
import { motion, useReducedMotion } from "motion/react";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  Asterisk,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   CONTACT INFORMATION CONFIGURATION
======================================== */

const contactDetails = {
  phone: "",
  email: "",
  location: "",
  workingHours: "",
  mapsUrl: "https://maps.app.goo.gl/ctMF6aZzKoAogsvf7",
};

/* ========================================
   CONTACT INFORMATION DATA
======================================== */

const contactItems = [
  {
    title: "Call Us",
    value: contactDetails.phone || "Phone number",
    action: "Make a Call",
    icon: Phone,
    href: contactDetails.phone
      ? `tel:${contactDetails.phone.replace(/[^\d+]/g, "")}`
      : "",
  },
  {
    title: "Email Us",
    value: contactDetails.email || "Email address",
    action: "Send an Email",
    icon: Mail,
    href: contactDetails.email
      ? `mailto:${contactDetails.email}`
      : "",
  },
  {
    title: "Our Location",
    value: contactDetails.location || "Business location",
    action: "Get Directions",
    icon: MapPin,
    href: contactDetails.mapsUrl,
    external: true,
  },
  {
    title: "Working Hours",
    value: contactDetails.workingHours || "Contact us for availability",
    action: "Plan a Conversation",
    icon: Clock,
    href: "#contact-form",
  },
];

/* ========================================
   CONTACT INFORMATION ITEM
======================================== */

function ContactItem({
  item,
  index,
  reduceMotion,
}) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 12,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.08,
        ease,
      }}
      className="
        group relative
        flex min-w-0 flex-col
        px-3 py-3
        sm:px-5 sm:py-4
        lg:px-6
        transition-colors duration-300
        hover:bg-[#d8b96c]/5

        border-[#d8b96c]/15

        [&:nth-child(odd)]:border-r
        [&:nth-child(-n+2)]:border-b

        lg:[&:nth-child(-n+2)]:border-b-0
        lg:[&:nth-child(odd)]:border-r-0
        lg:[&:not(:last-child)]:border-r
      "
    >

      {/* Contact Icon */}

      <span
        className="
          flex h-8 w-8
          shrink-0 items-center
          justify-center rounded-lg
          border border-[#d8b96c]/30
          bg-[#d8b96c]/10
          text-[#d8b96c]
          transition-colors duration-300
          group-hover:bg-[#d8b96c]
          group-hover:text-[#19191f]
        "
      >
        <Icon
          size={17}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </span>

      {/* Contact Heading */}

      <h3
        className="
          mt-3
          text-[15px]
          sm:text-[16px]
          lg:text-[17px]
          font-medium
          leading-snug
          text-white
        "
      >
        {item.title}
      </h3>

      {/* Contact Value */}

      <span
        className="
          mt-2 block
          text-[11px]
          sm:text-[12px]
          lg:text-[13px]
          leading-[1.7]
          break-words
          text-[#b9b9c4]
          [overflow-wrap:anywhere]
        "
      >
        {item.value}
      </span>

      {/* Contact Action */}

      <div className="mt-auto pt-3">
        {item.href ? (
          <a
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className="
              group/link
              flex w-full
              items-center justify-between
              gap-2 rounded-sm
              text-[10px]
              sm:text-[11px]
              font-medium
              text-[#d8b96c]
              transition-colors duration-300
              hover:text-white
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#d8b96c]
            "
          >
            <span>{item.action}</span>

            <ArrowUpRight
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
              className="
                shrink-0
                transition-transform duration-300
                motion-safe:group-hover/link:translate-x-0.5
                motion-safe:group-hover/link:-translate-y-0.5
              "
            />
          </a>
        ) : (
          <span className="text-[10px] sm:text-[11px] text-white/40">
            Contact details coming soon
          </span>
        )}
      </div>

    </motion.div>
  );
}

/* ========================================
   CONTACT STRIP BACKGROUND
======================================== */

function ContactStripBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* Subtle Background Grid */}

      <div
        className="
          absolute inset-0
          opacity-[0.025]
          bg-[linear-gradient(to_right,#d8b96c_1px,transparent_1px),linear-gradient(to_bottom,#d8b96c_1px,transparent_1px)]
          bg-size-[25px_25px]
        "
      />

      {/* Golden Background Glow */}

      <div
        className="
          absolute
          -bottom-28 left-[15%] right-[15%]
          h-48 rounded-full
          bg-[#d8b96c]/10
          blur-[65px]
        "
      />

      {/* Decorative Rings */}

      <div
        className="
          absolute
          -right-20 -bottom-32
          h-56 w-56
          rounded-full
          border border-[#d8b96c]/10
        "
      />

      <div
        className="
          absolute
          -right-24 -bottom-36
          h-64 w-64
          rounded-full
          border border-[#d8b96c]/5
        "
      />
    </div>
  );
}

/* ========================================
   MAIN CONTACT INFORMATION SECTION
======================================== */

export default function ContactInfo() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact-info"
      aria-labelledby="contact-info-heading"
      className="
        zen-section relative
        w-full overflow-hidden
        scroll-mt-28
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
            SECTION HEADER
        ===================================== */}

        <motion.header
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 12,
          }}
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
            mb-4 sm:mb-5
            flex flex-col
            gap-2
            lg:flex-row
            lg:items-end
            lg:justify-between
            lg:gap-8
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
                  h-2 w-2
                  shrink-0 rounded-full
                  bg-[var(--zen-gold)]
                "
              />

              <span
                className="
                  text-[10px]
                  sm:text-[11px]
                  font-medium uppercase
                  tracking-[0.18em]
                  text-[var(--zen-gold)]
                "
              >
                Connect Directly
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
              id="contact-info-heading"
              className="
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]
                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
              "
            >
              Always a Way{" "}

              <span className="text-[var(--zen-gold)]">
                to Reach Us.
              </span>
            </h2>

          </div>

          {/* Section Description */}

          <p
            className="
              max-w-[380px]
              text-[13px]
              lg:text-[14px]
              leading-[1.75]
              text-[var(--muted)]
              lg:text-right
            "
          >
            Good communication begins with the right
            connection. Choose a convenient way to
            reach our team.
          </p>

        </motion.header>

        {/* =====================================
            LUXURY CONTACT INFORMATION STRIP
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 15,
          }}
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
            relative isolate
            overflow-hidden
            rounded-[18px]
            sm:rounded-[22px]
            border border-[#d8b96c]/25
            bg-[#19191f]
            p-2 sm:p-3
            text-white
          "
        >

          <ContactStripBackground />

          <div
            className="
              grid min-w-0
              grid-cols-2
              lg:grid-cols-4
            "
          >
            {contactItems.map((item, index) => (
              <ContactItem
                key={item.title}
                item={item}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

        </motion.div>

        {/* =====================================
            BOTTOM BRAND SIGNATURE
        ===================================== */}

        <div
          className="
            mt-3 flex flex-wrap
            items-center justify-between
            gap-x-3 gap-y-2
          "
        >
          <div className="flex items-center gap-2">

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
                tracking-[0.12em]
                text-[var(--zen-gold)]
              "
            >
              Zen Marketing LLC
            </span>

          </div>

          <span
            className="
              text-[9px]
              sm:text-[10px]
              uppercase
              tracking-[0.1em]
              text-[var(--muted)]
            "
          >
            Your Business. Our Attention.
          </span>

        </div>
      </div>
    </section>
  );
}
