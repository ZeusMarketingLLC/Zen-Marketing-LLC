
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   CUSTOM SOCIAL MEDIA ICONS
======================================== */

function FacebookIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.099 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.955.931-1.955 1.887v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.099 24 12.073Z" />
    </svg>
  );
}

function InstagramIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
      />

      <circle cx="12" cy="12" r="4" />

      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function LinkedInIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.94v5.666H9.351V9h3.414v1.561h.046a3.742 3.742 0 0 1 3.368-1.85c3.601 0 4.268 2.37 4.268 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.205 24 24 23.227 24 22.271V1.729C24 .774 23.205 0 22.225 0Z" />
    </svg>
  );
}

function XIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.488 3.24H4.3l13.31 17.403Z" />
    </svg>
  );
}

function YouTubeIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.376.505A3.016 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.376-.505a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.815 9.815 0 0 1 6.988 2.899 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/* ========================================
   SOCIAL MEDIA CONFIGURATION
======================================== */

const socialLinks = [
  {
    name: "Facebook",
    icon: FacebookIcon,
    href: "",
  },
  {
    name: "Instagram",
    icon: InstagramIcon,
    href: "",
  },
  {
    name: "LinkedIn",
    icon: LinkedInIcon,
    href: "",
  },
  {
    name: "X",
    icon: XIcon,
    href: "",
  },
  {
    name: "YouTube",
    icon: YouTubeIcon,
    href: "",
  },
  {
    name: "WhatsApp",
    icon: WhatsAppIcon,
    href: "",
  },
];

/* ========================================
   SOCIAL MEDIA ITEM
======================================== */

function SocialItem({ item, index, reduceMotion }) {
  const Icon = item.icon;

  const content = (
    <>
      {/* Circular Social Icon */}

      <span
        className="
          flex h-[42px] w-[42px]
          sm:h-11 sm:w-11
          lg:h-12 lg:w-12
          items-center justify-center
          rounded-full
          border border-[var(--zen-gold)]/35
          bg-[var(--zen-gold-soft)]
          text-[var(--zen-gold)]
          transition-all duration-300
          group-hover:border-[var(--zen-gold)]
          group-hover:bg-[var(--zen-gold)]
          group-hover:text-[var(--background)]
          motion-safe:group-hover:-translate-y-1
        "
      >
        <Icon size={19} />
      </span>

      {/* Platform Name */}

      <span
        className="
          mt-2.5
          text-[12px]
          sm:text-[13px]
          lg:text-[14px]
          font-medium
          text-[var(--foreground)]
          transition-colors duration-300
          group-hover:text-[var(--zen-gold)]
        "
      >
        {item.name}
      </span>
    </>
  );

  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 10,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : index * 0.07,
        ease,
      }}
      className="min-w-0"
    >
      {item.href ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Connect with Zen Marketing on ${item.name}`}
          className="
            group flex flex-col
            items-center justify-center
            rounded-xl px-2 py-2
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[var(--zen-gold)]
          "
        >
          {content}
        </a>
      ) : (
        <div
          className="
            flex flex-col
            items-center justify-center
            rounded-xl px-2 py-2
          "
          title={`${item.name} link coming soon`}
        >
          {content}
        </div>
      )}
    </motion.div>
  );
}

/* ========================================
   MAIN CONTACT CONNECT SECTION
======================================== */

export default function ContactConnect() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact-connect"
      aria-labelledby="contact-connect-heading"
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
            border border-[var(--border-color)]
            bg-[var(--background)]
            p-4 sm:p-5 lg:p-6
          "
        >

          {/* =====================================
              CENTERED SECTION HEADER
          ===================================== */}

          <header className="relative text-center">

            {/* Eyebrow */}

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
                  text-[10px] sm:text-[11px]
                  font-medium uppercase
                  tracking-[0.16em]
                  text-[var(--zen-gold)]
                "
              >
                Follow Our Journey
              </span>

              <span
                aria-hidden="true"
                className="
                  h-px w-5 sm:w-8
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* Section Heading */}

            <h2
              id="contact-connect-heading"
              className="
                mt-2.5
                text-[20px]
                sm:text-[22px]
                lg:text-[26px]
                font-semibold
                leading-[1.3]
                tracking-[-0.025em]
              "
            >
              Let Us Stay{" "}

              <span className="text-[var(--zen-gold)]">
                in Touch.
              </span>
            </h2>

            {/* Section Description */}

            <p
              className="
                mx-auto mt-2
                max-w-[480px]
                text-[13px]
                lg:text-[14px]
                leading-[1.75]
                text-[var(--muted)]
              "
            >
              More ideas. More conversations.
              More ways to connect.
            </p>

          </header>

          {/* =====================================
              SOCIAL MEDIA ICONS
          ===================================== */}

          <div
            className="
              relative mt-4 sm:mt-5
              border-y
              border-[var(--border-color)]
              py-3 sm:py-4
            "
          >
            <div
              className="
                mx-auto grid
                max-w-[950px]
                grid-cols-3
                gap-x-2 gap-y-3
                md:grid-cols-6
                sm:gap-x-4
              "
            >
              {socialLinks.map((item, index) => (
                <SocialItem
                  key={item.name}
                  item={item}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          </div>

          {/* =====================================
              BOTTOM BRAND SIGNATURE
          ===================================== */}

          <div className="relative mt-3 text-center">
            <span
              className="
                text-[9px]
                sm:text-[10px]
                font-medium uppercase
                tracking-[0.14em]
                text-[var(--zen-gold)]
              "
            >
              Zen Marketing LLC · Connected by Ideas.
            </span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
