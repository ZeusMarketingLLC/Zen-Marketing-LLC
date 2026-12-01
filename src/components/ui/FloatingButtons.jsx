
import { motion, useReducedMotion } from "motion/react";
import {
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

/* ========================================
   WHATSAPP SVG ICON
======================================== */

function WhatsAppIcon({ size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.1-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.65-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.9 9.83 9.83 0 0 1 2.893 6.994c-.003 5.45-4.437 9.882-9.885 9.882M20.464 3.488A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/* ========================================
   FLOATING BUTTONS CONFIGURATION
======================================== */

const floatingButtons = [
  {
    id: "call",
    label: "Call Us",
    icon: Phone,
    href: "",
    color: "#171717",
    textColor: "#ffffff",
    enabled: false,
    external: false,
    pulse: false,
  },
  {
    id: "email",
    label: "Email Us",
    icon: Mail,
    href: "",
    color: "#a98743",
    textColor: "#ffffff",
    enabled: false,
    external: false,
    pulse: false,
  },
  {
    id: "messenger",
    label: "Messenger",
    icon: MessageCircle,
    href: "",
    color: "#1877f2",
    textColor: "#ffffff",
    enabled: false,
    external: true,
    pulse: false,
  },
  {
    id: "whatsapp",
    label: "Chat on WhatsApp",
    icon: WhatsAppIcon,
    href: "",
    color: "#25d366",
    textColor: "#ffffff",
    enabled: true,
    external: true,
    pulse: true,
  },
];

/* ========================================
   REUSABLE FLOATING BUTTON
======================================== */

function FloatingButton({
  button,
  index,
  reduceMotion,
}) {
  const Icon = button.icon;

  const hasLink = Boolean(button.href?.trim());

  const buttonClass = `
    group relative isolate
    flex shrink-0
    h-[48px] w-[48px]
    min-h-[48px] min-w-[48px]

    items-center justify-center
    rounded-full

    shadow-[0_5px_20px_rgba(0,0,0,0.18)]

    transition-shadow duration-300

    hover:shadow-[0_8px_28px_rgba(0,0,0,0.25)]

    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-[var(--zen-gold)]

    sm:h-[54px] sm:w-[54px]
    sm:min-h-[54px] sm:min-w-[54px]
  `;

  const content = (
    <>
      {/* SUBTLE PULSE ANIMATION */}

      {button.pulse && !reduceMotion && hasLink && (
        <motion.span
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 -z-10
            rounded-full
          "
          style={{
            backgroundColor: button.color,
          }}
          animate={{
            scale: [1, 1.45, 1.45],
            opacity: [0.35, 0, 0],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            repeatDelay: 1,
            ease: "easeOut",
          }}
        />
      )}

      {/* BUTTON ICON */}

      <span
        className="
          relative z-10
          flex shrink-0
          items-center justify-center
        "
      >
        <Icon
          size={25}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </span>

      {/* HOVER TOOLTIP */}

      <span
        className="
          pointer-events-none
          absolute right-full top-1/2

          mr-3
          -translate-y-1/2
          translate-x-2

          whitespace-nowrap
          rounded-lg

          border border-[var(--border-color)]
          bg-[var(--surface)]

          px-3 py-2

          text-[12px] font-medium
          text-[var(--foreground)]

          opacity-0

          shadow-[0_4px_20px_rgba(0,0,0,0.08)]

          transition-all duration-300

          group-hover:translate-x-0
          group-hover:opacity-100

          group-focus-visible:translate-x-0
          group-focus-visible:opacity-100
        "
      >
        {hasLink ? button.label : "Coming Soon"}
      </span>
    </>
  );

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              x: 20,
              scale: 0.85,
            }
      }
      animate={{
        opacity: 1,
        x: 0,
        scale: 1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {hasLink ? (
        <motion.a
          href={button.href}
          target={
            button.external ? "_blank" : undefined
          }
          rel={
            button.external
              ? "noopener noreferrer"
              : undefined
          }
          aria-label={button.label}
          className={`${buttonClass} cursor-pointer`}
          style={{
            backgroundColor: button.color,
            color: button.textColor,
          }}
          whileHover={
            reduceMotion
              ? undefined
              : { scale: 1.08 }
          }
          whileTap={
            reduceMotion
              ? undefined
              : { scale: 0.94 }
          }
        >
          {content}
        </motion.a>
      ) : (
        <div
          role="img"
          aria-label={`${button.label} coming soon`}
          className={`${buttonClass} cursor-default`}
          style={{
            backgroundColor: button.color,
            color: button.textColor,
          }}
        >
          {content}
        </div>
      )}
    </motion.div>
  );
}

/* ========================================
   GLOBAL FLOATING BUTTONS CONTAINER
======================================== */

export default function FloatingButtons() {
  const reduceMotion = useReducedMotion();

  const activeButtons = floatingButtons.filter(
    (button) => button.enabled
  );

  if (activeButtons.length === 0) {
    return null;
  }

  return (
    <aside
      aria-label="Quick contact options"
      style={{
        position: "fixed",
        right: "max(16px, env(safe-area-inset-right))",
        bottom: "max(20px, env(safe-area-inset-bottom))",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "12px",
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      {activeButtons.map((button, index) => (
        <div
          key={button.id}
          style={{
            pointerEvents: "auto",
          }}
        >
          <FloatingButton
            button={button}
            index={index}
            reduceMotion={reduceMotion}
          />
        </div>
      ))}
    </aside>
  );
}
