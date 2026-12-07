
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Asterisk,
  Search,
  MousePointerClick,
  Megaphone,
  CodeXml,
  Share2,
  Palette,
  Check,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Mail,
  MessageCircle,
  ShieldCheck,
  CircleCheck,
  ClipboardList,
  UserRound,
  Layers,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ========================================
   CONTACT CONFIGURATION
======================================== */

const contactConfig = {
  email: "",
  whatsapp: "",
};

/* ========================================
   FORM STEPS
======================================== */

const steps = [
  {
    title: "Choose Your Services",
    description: "Select your required services.",
    icon: Layers,
  },
  {
    title: "Business Information",
    description: "Tell us about your business.",
    icon: UserRound,
  },
  {
    title: "Project Requirements",
    description: "Share your goals and budget.",
    icon: ClipboardList,
  },
];

/* ========================================
   AVAILABLE SERVICES
======================================== */

const services = [
  {
    title: "SEO",
    description: "Organic search visibility",
    icon: Search,
  },
  {
    title: "Google Ads",
    description: "Paid search advertising",
    icon: MousePointerClick,
  },
  {
    title: "Meta Ads",
    description: "Facebook and Instagram ads",
    icon: Megaphone,
  },
  {
    title: "Website Development",
    description: "Professional business websites",
    icon: CodeXml,
  },
  {
    title: "Social Media Marketing",
    description: "Content and audience growth",
    icon: Share2,
  },
  {
    title: "Creative & Branding",
    description: "Visual identity and graphics",
    icon: Palette,
  },
];

/* ========================================
   BUDGET OPTIONS
======================================== */

const budgets = [
  "Under $500",
  "$500 - $1,000",
  "$1,000 - $2,500",
  "$2,500 - $5,000",
  "$5,000+",
  "Not decided yet",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  website: "",
  budget: "",
  details: "",
};

/* ========================================
   COMMON INPUT STYLING
======================================== */

const inputClass = `
  w-full min-w-0
  rounded-lg
  border border-[var(--border-color)]
  bg-[var(--background)]
  px-3 py-2.5
  text-[13px] lg:text-[14px]
  text-[var(--foreground)]
  placeholder:text-[var(--muted)]
  outline-none
  transition-colors duration-300
  focus:border-[var(--zen-gold)]
  focus:ring-1
  focus:ring-[var(--zen-gold)]/30
`;

/* ========================================
   REUSABLE FORM FIELD
======================================== */

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  error,
  autoComplete,
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={`contact-${name}`}
        className="
          mb-1.5 block
          text-[12px] lg:text-[13px]
          font-medium
          text-[var(--foreground)]
        "
      >
        {label}

        {required && (
          <span className="ml-1 text-[var(--zen-gold)]">
            *
          </span>
        )}
      </label>

      <input
        id={`contact-${name}`}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        onChange={(event) =>
          onChange(name, event.target.value)
        }
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `contact-error-${name}` : undefined
        }
        className={`
          ${inputClass}
          min-h-10
          ${error ? "border-red-500" : ""}
        `}
      />

      {error && (
        <span
          id={`contact-error-${name}`}
          className="
            mt-1 block
            text-[11px]
            text-red-600 dark:text-red-400
          "
        >
          {error}
        </span>
      )}
    </div>
  );
}

/* ========================================
   LEFT SIDE PROJECT PLANNER
======================================== */

function ProjectPlanner({
  step,
  onStepChange,
  reduceMotion,
}) {
  return (
    <motion.aside
      initial={{
        opacity: reduceMotion ? 1 : 0,
        x: reduceMotion ? 0 : -15,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        ease,
      }}
      className="
        relative isolate
        flex min-w-0
        flex-col justify-center
        overflow-hidden
        rounded-[18px]
        sm:rounded-[22px]
        border border-[#d8b96c]/25
        bg-[#19191f]
        p-4 sm:p-5 lg:p-6
        text-white
      "
    >
      {/* Background Grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          opacity-[0.035]
          bg-[linear-gradient(to_right,#d8b96c_1px,transparent_1px),linear-gradient(to_bottom,#d8b96c_1px,transparent_1px)]
          bg-size-[25px_25px]
        "
      />

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-20 -bottom-20
          -z-10 h-64 w-64
          rounded-full
          bg-[#d8b96c]/10
          blur-[75px]
        "
      />

      {/* Decorative Rings */}

      {[180, 220, 260].map((size) => (
        <div
          key={size}
          aria-hidden="true"
          style={{
            width: size,
            height: size,
          }}
          className="
            pointer-events-none
            absolute -right-24 -bottom-32
            -z-10 rounded-full
            border border-[#d8b96c]/10
          "
        />
      ))}

      {/* Eyebrow */}

      <div className="flex items-center gap-2">
        <Asterisk
          size={17}
          strokeWidth={1.4}
          aria-hidden="true"
          className="text-[#d8b96c]"
        />

        <span
          className="
            text-[10px] sm:text-[11px]
            font-medium uppercase
            tracking-[0.16em]
            text-[#d8b96c]
          "
        >
          Project Planner
        </span>
      </div>

      {/* Heading */}

      <h2
        id="contact-form-heading"
        className="
          mt-4
          text-[20px]
          sm:text-[22px]
          lg:text-[26px]
          font-semibold
          leading-[1.3]
          tracking-[-0.025em]
        "
      >
        Your Vision.

        <span className="block text-[#d8b96c]">
          Our Starting Point.
        </span>
      </h2>

      <p
        className="
          mt-3 max-w-[340px]
          text-[13px] lg:text-[14px]
          leading-[1.75]
          text-[#b9b9c4]
        "
      >
        Tell us what you need in three simple steps.
        Share your business goals and project ideas
        with our team.
      </p>

      {/* =====================================
          INTERACTIVE STEP INDICATORS
      ===================================== */}

      <div
        className="
          mt-5 space-y-2
          border-t border-[#d8b96c]/15
          pt-4
        "
      >
        {steps.map((item, index) => {
          const Icon = item.icon;

          const isActive = step === index;
          const isComplete = step > index;

          return (
            <button
              key={item.title}
              type="button"
              disabled={index > step}
              aria-current={
                isActive ? "step" : undefined
              }
              onClick={() => onStepChange(index)}
              className={`
                flex w-full
                items-center gap-3
                rounded-xl border
                p-2.5
                text-left
                transition-colors duration-300
                focus-visible:outline-2
                focus-visible:outline-[#d8b96c]
                ${
                  isActive
                    ? `
                      border-[#d8b96c]/35
                      bg-[#d8b96c]/10
                    `
                    : `
                      border-transparent
                      bg-transparent
                    `
                }
                ${
                  index > step
                    ? "cursor-default opacity-60"
                    : "cursor-pointer"
                }
              `}
            >
              {/* Step Number */}

              <span
                className={`
                  flex h-8 w-8
                  shrink-0 items-center
                  justify-center rounded-full
                  border border-[#d8b96c]/40
                  text-[11px] font-medium
                  ${
                    isActive || isComplete
                      ? `
                        bg-[#d8b96c]
                        text-[#19191f]
                      `
                      : "text-[#d8b96c]"
                  }
                `}
              >
                {isComplete ? (
                  <Check
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                ) : (
                  String(index + 1).padStart(2, "0")
                )}
              </span>

              {/* Step Content */}

              <div className="min-w-0 flex-1">
                <span
                  className={`
                    block
                    text-[12px] sm:text-[13px]
                    font-medium
                    ${
                      isActive
                        ? "text-[#d8b96c]"
                        : "text-white"
                    }
                  `}
                >
                  {item.title}
                </span>

                <span
                  className="
                    mt-0.5 block
                    text-[10px]
                    leading-relaxed
                    text-[#b9b9c4]
                  "
                >
                  {item.description}
                </span>
              </div>

              <Icon
                size={16}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 text-[#d8b96c]/70"
              />
            </button>
          );
        })}
      </div>

      {/* Brand Signature */}

      <div
        className="
          mt-4
          flex items-center justify-between gap-2
          border-t border-[#d8b96c]/15
          pt-3
        "
      >
        <span
          className="
            text-[9px]
            uppercase tracking-wider
            text-[#d8b96c]
          "
        >
          Zen Marketing LLC
        </span>

        <span
          className="
            text-[8px]
            uppercase tracking-wider
            text-[#d8b96c]/60
          "
        >
          Ideas With Purpose
        </span>
      </div>
    </motion.aside>
  );
}

/* ========================================
   STEP 01 — SERVICE SELECTION
======================================== */

function ServiceSelection({
  selectedServices,
  onToggle,
  error,
}) {
  return (
    <div>
      <h3
        className="
          text-[15px]
          sm:text-[16px]
          lg:text-[17px]
          font-semibold
        "
      >
        What Can We Help You With?
      </h3>

      <p
        className="
          mt-1.5
          text-[12px] sm:text-[13px]
          text-[var(--muted)]
        "
      >
        Select one or multiple services.
      </p>

      <div
        role="group"
        aria-label="Required services"
        className="
          mt-4 grid grid-cols-2
          gap-2 sm:gap-3
        "
      >
        {services.map((item) => {
          const Icon = item.icon;

          const isSelected =
            selectedServices.includes(item.title);

          return (
            <button
              key={item.title}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggle(item.title)}
              className={`
                group flex min-w-0
                cursor-pointer flex-col
                rounded-xl border
                p-3 sm:p-3.5
                text-left
                transition-colors duration-300
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[var(--zen-gold)]
                ${
                  isSelected
                    ? `
                      border-[var(--zen-gold)]
                      bg-[var(--zen-gold-soft)]
                    `
                    : `
                      border-[var(--border-color)]
                      bg-[var(--background)]
                      hover:border-[var(--zen-gold)]
                    `
                }
              `}
            >
              {/* Service Icon */}

              <div
                className="
                  flex w-full items-center
                  justify-between gap-2
                "
              >
                <span
                  className="
                    flex h-8 w-8
                    items-center justify-center
                    rounded-lg
                    bg-[var(--zen-gold-soft)]
                    text-[var(--zen-gold)]
                  "
                >
                  <Icon
                    size={17}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>

                {/* Selection Indicator */}

                <span
                  aria-hidden="true"
                  className={`
                    flex h-[17px] w-[17px]
                    shrink-0 items-center
                    justify-center rounded-full border
                    ${
                      isSelected
                        ? `
                          border-[var(--zen-gold)]
                          bg-[var(--zen-gold)]
                          text-[var(--background)]
                        `
                        : "border-[var(--border-color)]"
                    }
                  `}
                >
                  {isSelected && (
                    <Check
                      size={11}
                      strokeWidth={2}
                    />
                  )}
                </span>
              </div>

              {/* Service Name */}

              <span
                className="
                  mt-2.5
                  text-[12px]
                  sm:text-[13px]
                  lg:text-[14px]
                  font-medium leading-snug
                "
              >
                {item.title}
              </span>

              <span
                className="
                  mt-1
                  text-[10px] sm:text-[11px]
                  leading-relaxed
                  text-[var(--muted)]
                "
              >
                {item.description}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Services Counter */}

      <div
        className="
          mt-3 flex items-center gap-2
          text-[11px]
          text-[var(--zen-gold)]
        "
        aria-live="polite"
      >
        <CircleCheck
          size={14}
          strokeWidth={1.5}
          aria-hidden="true"
        />

        {selectedServices.length}{" "}
        {selectedServices.length === 1
          ? "service selected"
          : "services selected"}
      </div>

      {error && (
        <span
          role="alert"
          className="
            mt-2 block
            text-[12px]
            text-red-600 dark:text-red-400
          "
        >
          {error}
        </span>
      )}
    </div>
  );
}

/* ========================================
   STEP 02 — BUSINESS INFORMATION
======================================== */

function BusinessInformation({
  formData,
  onChange,
  errors,
}) {
  return (
    <div>
      <h3
        className="
          text-[15px]
          sm:text-[16px]
          lg:text-[17px]
          font-semibold
        "
      >
        Tell Us About Your Business
      </h3>

      <p
        className="
          mt-1.5
          text-[12px] sm:text-[13px]
          text-[var(--muted)]
        "
      >
        Share your contact and business information.
      </p>

      <div
        className="
          mt-4 grid grid-cols-1
          gap-3
          sm:grid-cols-2
        "
      >
        <FormField
          label="Full Name"
          name="name"
          placeholder="Your full name"
          autoComplete="name"
          value={formData.name}
          onChange={onChange}
          error={errors.name}
          required
        />

        <FormField
          label="Email Address"
          name="email"
          type="email"
          placeholder="Your email address"
          autoComplete="email"
          value={formData.email}
          onChange={onChange}
          error={errors.email}
          required
        />

        <FormField
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="+1"
          autoComplete="tel"
          value={formData.phone}
          onChange={onChange}
          error={errors.phone}
        />

        <FormField
          label="Business Name"
          name="company"
          placeholder="Your company name"
          autoComplete="organization"
          value={formData.company}
          onChange={onChange}
          error={errors.company}
        />

        <div className="sm:col-span-2">
          <FormField
            label="Website URL"
            name="website"
            type="url"
            placeholder="https://yourwebsite.com"
            autoComplete="url"
            value={formData.website}
            onChange={onChange}
            error={errors.website}
          />
        </div>
      </div>
    </div>
  );
}

/* ========================================
   STEP 03 — PROJECT REQUIREMENTS
======================================== */

function ProjectRequirements({
  formData,
  onChange,
  selectedServices,
  errors,
}) {
  return (
    <div>
      <h3
        className="
          text-[15px]
          sm:text-[16px]
          lg:text-[17px]
          font-semibold
        "
      >
        Share Your Project Details
      </h3>

      <p
        className="
          mt-1.5
          text-[12px] sm:text-[13px]
          text-[var(--muted)]
        "
      >
        Help us understand your project goals.
      </p>

      {/* Budget Selection */}

      <div className="mt-4">
        <label
          htmlFor="contact-budget"
          className="
            mb-1.5 block
            text-[12px] lg:text-[13px]
            font-medium
          "
        >
          Estimated Budget (USD)
        </label>

        <select
          id="contact-budget"
          name="budget"
          value={formData.budget}
          onChange={(event) =>
            onChange("budget", event.target.value)
          }
          className={`${inputClass} min-h-10`}
        >
          <option value="">Select your budget</option>

          {budgets.map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </select>
      </div>

      {/* Project Description */}

      <div className="mt-3">
        <label
          htmlFor="contact-details"
          className="
            mb-1.5 block
            text-[12px] lg:text-[13px]
            font-medium
          "
        >
          Project Requirements

          <span className="ml-1 text-[var(--zen-gold)]">
            *
          </span>
        </label>

        <textarea
          id="contact-details"
          name="details"
          rows={4}
          required
          value={formData.details}
          placeholder="
Tell us about your business goals and project requirements...
          "
          onChange={(event) =>
            onChange("details", event.target.value)
          }
          aria-invalid={Boolean(errors.details)}
          aria-describedby={
            errors.details
              ? "contact-error-details"
              : undefined
          }
          className={`
            ${inputClass}
            min-h-[100px] resize-y
            ${errors.details ? "border-red-500" : ""}
          `}
        />

        {errors.details && (
          <span
            id="contact-error-details"
            className="
              mt-1 block
              text-[11px]
              text-red-600 dark:text-red-400
            "
          >
            {errors.details}
          </span>
        )}
      </div>

      {/* Selected Services Summary */}

      <div
        className="
          mt-3 rounded-lg
          border border-[var(--border-color)]
          bg-[var(--background)]
          p-3
        "
      >
        <span
          className="
            text-[11px]
            font-medium
            text-[var(--zen-gold)]
          "
        >
          Selected Services
        </span>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {selectedServices.map((service) => (
            <span
              key={service}
              className="
                inline-flex items-center gap-1
                rounded-full
                border border-[var(--zen-gold)]/25
                bg-[var(--zen-gold-soft)]
                px-2.5 py-1
                text-[10px] sm:text-[11px]
                text-[var(--zen-gold)]
              "
            >
              <Check
                size={11}
                aria-hidden="true"
              />

              {service}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ========================================
   MAIN CONTACT FORM SECTION
======================================== */

export default function ContactForm() {
  const reduceMotion = useReducedMotion();

  const [step, setStep] = useState(0);

  const [selectedServices, setSelectedServices] =
    useState([]);

  const [formData, setFormData] =
    useState(initialForm);

  const [errors, setErrors] = useState({});

  const [status, setStatus] = useState("");

  const progress =
    ((step + 1) / steps.length) * 100;

  /* ======================================
     UPDATE FORM FIELDS
  ====================================== */

  function handleChange(name, value) {
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setStatus("");
  }

  /* ======================================
     SELECT MULTIPLE SERVICES
  ====================================== */

  function toggleService(service) {
    setSelectedServices((previous) =>
      previous.includes(service)
        ? previous.filter((item) => item !== service)
        : [...previous, service]
    );

    setErrors((previous) => ({
      ...previous,
      services: "",
    }));

    setStatus("");
  }

  /* ======================================
     FORM VALIDATION
  ====================================== */

  function getStepErrors(currentStep) {
    const nextErrors = {};

    if (currentStep === 0) {
      if (selectedServices.length === 0) {
        nextErrors.services =
          "Please select at least one service.";
      }
    }

    if (currentStep === 1) {
      if (!formData.name.trim()) {
        nextErrors.name =
          "Please enter your full name.";
      }

      if (!formData.email.trim()) {
        nextErrors.email =
          "Please enter your email address.";
      } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          formData.email.trim()
        )
      ) {
        nextErrors.email =
          "Please enter a valid email address.";
      }

      if (formData.phone.trim()) {
        const digits = formData.phone.replace(/\D/g, "");

        if (digits.length < 7 || digits.length > 15) {
          nextErrors.phone =
            "Please enter a valid phone number.";
        }
      }

      if (formData.website.trim()) {
        try {
          const url = new URL(
            formData.website.trim()
          );

          if (
            !["http:", "https:"].includes(url.protocol) ||
            !url.hostname.includes(".")
          ) {
            throw new Error("Invalid website");
          }
        } catch {
          nextErrors.website =
            "Enter a valid URL including https://";
        }
      }
    }

    if (currentStep === 2) {
      if (formData.details.trim().length < 10) {
        nextErrors.details =
          "Please provide at least 10 characters.";
      }
    }

    return nextErrors;
  }

  function validateStep(currentStep) {
    const nextErrors = getStepErrors(currentStep);

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  /* ======================================
     STEP NAVIGATION
  ====================================== */

  function handleNext() {
    if (!validateStep(step)) return;

    setStatus("");

    setStep((previous) =>
      Math.min(previous + 1, steps.length - 1)
    );
  }

  function handleBack() {
    setErrors({});
    setStatus("");

    setStep((previous) =>
      Math.max(previous - 1, 0)
    );
  }

  function handleStepChange(index) {
    if (index > step) return;

    setErrors({});
    setStatus("");
    setStep(index);
  }

  /* ======================================
     VALIDATE COMPLETE INQUIRY
  ====================================== */

  function validateAll() {
    for (let index = 0; index < steps.length; index++) {
      const nextErrors = getStepErrors(index);

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        setStep(index);
        setStatus("");
        return false;
      }
    }

    setErrors({});
    return true;
  }

  /* ======================================
     GENERATE INQUIRY MESSAGE
  ====================================== */

  function buildMessage() {
    return [
      "NEW PROJECT INQUIRY",
      "Zen Marketing LLC",
      "",
      "CUSTOMER INFORMATION",
      `Full Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Phone: ${formData.phone.trim() || "Not provided"}`,
      `Business: ${formData.company.trim() || "Not provided"}`,
      `Website: ${formData.website.trim() || "Not provided"}`,
      "",
      "REQUIRED SERVICES",
      ...selectedServices.map(
        (service) => `- ${service}`
      ),
      "",
      `Estimated Budget: ${formData.budget || "Not decided"}`,
      "",
      "PROJECT REQUIREMENTS",
      formData.details.trim(),
      "",
      "Inquiry prepared from Zen Marketing website.",
    ].join("\n");
  }

  /* ======================================
     SEND VIA EMAIL CLIENT
  ====================================== */

  function handleEmailSubmit(event) {
    event.preventDefault();

    if (step < steps.length - 1) {
      handleNext();
      return;
    }

    if (!validateAll()) return;

    const recipient = contactConfig.email.trim();

    if (!recipient) {
      setStatus(
        "The inquiry email has not been configured yet."
      );
      return;
    }

    const subject = encodeURIComponent(
      "New Project Inquiry - Zen Marketing LLC"
    );

    const body = encodeURIComponent(
      buildMessage()
    );

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;

    setStatus(
      "Your email draft is ready. Send it from your email application to complete the inquiry."
    );
  }

  /* ======================================
     SEND VIA WHATSAPP
  ====================================== */

  function handleWhatsAppSubmit() {
    if (!validateAll()) return;

    const number =
      contactConfig.whatsapp.replace(/\D/g, "");

    if (!/^\d{7,15}$/.test(number)) {
      setStatus(
        "The WhatsApp number has not been configured yet."
      );
      return;
    }

    const message = encodeURIComponent(
      buildMessage()
    );

    const url =
      `https://wa.me/${number}?text=${message}`;

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );

    setStatus(
      "Continue in WhatsApp and send the prepared message to complete your inquiry."
    );
  }

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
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
        <div
          className="
            grid grid-cols-1
            items-stretch
            gap-3 sm:gap-4
            lg:grid-cols-[0.75fr_1.25fr]
            lg:gap-5
          "
        >
          {/* LEFT SIDE — PROJECT PLANNER */}

          <ProjectPlanner
            step={step}
            onStepChange={handleStepChange}
            reduceMotion={reduceMotion}
          />

          {/* RIGHT SIDE — MULTI STEP FORM */}

          <motion.form
            noValidate
            onSubmit={handleEmailSubmit}
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 15,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              ease,
            }}
            className="
              flex min-w-0 flex-col
              rounded-[18px]
              sm:rounded-[22px]
              border border-[var(--border-color)]
              bg-[var(--surface)]
              p-4 sm:p-5
            "
          >
            {/* =================================
                FORM PROGRESS HEADER
            ================================= */}

            <div
              className="
                flex items-center
                justify-between gap-2
              "
            >
              <span
                className="
                  text-[10px] sm:text-[11px]
                  font-medium uppercase
                  tracking-wider
                  text-[var(--muted)]
                "
              >
                Step{" "}
                {String(step + 1).padStart(2, "0")}
                {" of "}
                {String(steps.length).padStart(2, "0")}
              </span>

              <span
                className="
                  text-[11px]
                  font-medium
                  text-[var(--zen-gold)]
                "
              >
                {Math.round(progress)}%
              </span>
            </div>

            {/* Animated Progress Bar */}

            <div
              role="progressbar"
              aria-label="Form progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              className="
                mt-2 h-1.5 w-full
                overflow-hidden rounded-full
                bg-[var(--border-color)]
              "
            >
              <motion.div
                initial={false}
                animate={{
                  width: `${progress}%`,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  ease,
                }}
                className="
                  h-full rounded-full
                  bg-[var(--zen-gold)]
                "
              />
            </div>

            {/* =================================
                ANIMATED FORM STEPS
            ================================= */}

            <div className="mt-4 flex-1">
              <AnimatePresence
                mode="wait"
                initial={false}
              >
                <motion.div
                  key={step}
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
                    y: reduceMotion ? 0 : -5,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.2,
                    ease,
                  }}
                >
                  {step === 0 && (
                    <ServiceSelection
                      selectedServices={selectedServices}
                      onToggle={toggleService}
                      error={errors.services}
                    />
                  )}

                  {step === 1 && (
                    <BusinessInformation
                      formData={formData}
                      onChange={handleChange}
                      errors={errors}
                    />
                  )}

                  {step === 2 && (
                    <ProjectRequirements
                      formData={formData}
                      onChange={handleChange}
                      selectedServices={selectedServices}
                      errors={errors}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* =================================
                FORM NAVIGATION BUTTONS
            ================================= */}

            <div
              className="
                mt-5 flex flex-wrap
                items-center gap-2
                border-t
                border-[var(--border-color)]
                pt-3
              "
            >
              {step > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="
                    inline-flex min-h-10
                    cursor-pointer
                    items-center justify-center
                    gap-2 rounded-full
                    border border-[var(--border-color)]
                    px-4 py-2
                    text-[12px] font-medium
                    text-[var(--foreground)]
                    transition-colors duration-300
                    hover:border-[var(--zen-gold)]
                    hover:text-[var(--zen-gold)]
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[var(--zen-gold)]
                  "
                >
                  <ArrowLeft
                    size={14}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  Back
                </button>
              )}

              <div className="flex-1" />

              {/* Continue Button */}

              {step < steps.length - 1 ? (
                <button
                  type="submit"
                  className="
                    group inline-flex
                    min-h-10 cursor-pointer
                    items-center justify-center
                    gap-2 rounded-full
                    bg-[var(--zen-gold)]
                    px-5 py-2.5
                    text-[12px] font-semibold
                    text-[var(--background)]
                    transition-colors duration-300
                    hover:bg-[#b9974f]
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[var(--zen-gold)]
                  "
                >
                  Continue

                  <ArrowRight
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="
                      transition-transform duration-300
                      motion-safe:group-hover:translate-x-1
                    "
                  />
                </button>
              ) : (
                <>
                  {/* WhatsApp Submission */}

                  <button
                    type="button"
                    onClick={handleWhatsAppSubmit}
                    className="
                      inline-flex min-h-10
                      cursor-pointer
                      items-center justify-center
                      gap-2 rounded-full
                      border border-[var(--zen-gold)]/50
                      px-3.5 py-2.5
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
                    <MessageCircle
                      size={15}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />

                    WhatsApp
                  </button>

                  {/* Email Submission */}

                  <button
                    type="submit"
                    className="
                      group inline-flex min-h-10
                      cursor-pointer
                      items-center justify-center
                      gap-2 rounded-full
                      bg-[var(--zen-gold)]
                      px-3.5 py-2.5
                      text-[11px] sm:text-[12px]
                      font-semibold
                      text-[var(--background)]
                      transition-colors duration-300
                      hover:bg-[#b9974f]
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[var(--zen-gold)]
                    "
                  >
                    <Mail
                      size={15}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />

                    Send via Email

                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                    />
                  </button>
                </>
              )}
            </div>

            {/* =================================
                FORM STATUS MESSAGE
            ================================= */}

            <div aria-live="polite">
              {status && (
                <div
                  className="
                    mt-3 rounded-lg
                    border border-[var(--zen-gold)]/25
                    bg-[var(--zen-gold-soft)]
                    p-3
                    text-[12px]
                    leading-relaxed
                    text-[var(--foreground)]
                  "
                >
                  {status}
                </div>
              )}
            </div>

            {/* Privacy Information */}

            <div
              className="
                mt-3 flex items-start gap-1.5
                text-[10px] sm:text-[11px]
                leading-relaxed
                text-[var(--muted)]
              "
            >
              <ShieldCheck
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="
                  mt-0.5 shrink-0
                  text-[var(--zen-gold)]
                "
              />

              <span>
                Your details will be included in your
                chosen email or WhatsApp inquiry.
              </span>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
