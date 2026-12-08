
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/* ========================================
   GLOBAL WEBSITE CONFIGURATION
======================================== */

const website = {
  name: "Zen Marketing LLC",
  domain: "",
  language: "en-US",

  // Development Mode
  // Change to true when the website is live
  allowIndexing: false,
};

/* ========================================
   PAGE SEO CONFIGURATION
======================================== */

const pageSEO = {
  "/": {
    title: "Digital Marketing Agency | Zen Marketing LLC",
    description:
      "Grow your business with Zen Marketing LLC. We provide professional SEO, digital advertising, website development and creative marketing services.",
    robots: "index, follow",
  },

  "/about": {
    title: "About Our Digital Agency | Zen Marketing LLC",
    description:
      "Learn about Zen Marketing LLC, our creative approach and the values behind our digital marketing services. Meet the team behind our work.",
    robots: "noindex, follow",
  },

  "/services": {
    title: "Digital Marketing Services | Zen Marketing LLC",
    description:
      "Discover our digital marketing services including SEO, Google Ads, Meta Ads, website development, social media marketing and creative branding.",
    robots: "noindex, follow",
  },

  "/portfolio": {
    title: "Our Digital Portfolio | Zen Marketing LLC",
    description:
      "Discover our portfolio of website development, digital advertising, SEO and creative projects across different businesses and industries.",
    robots: "noindex, follow",
  },

  "/blog": {
    title: "Digital Marketing Blog | Zen Marketing LLC",
    description:
      "Read practical digital marketing insights covering SEO, paid advertising, website development, branding and social media marketing strategies.",
    robots: "noindex, follow",
  },

  "/contact": {
    title: "Contact Our Digital Agency | Zen Marketing LLC",
    description:
      "Contact Zen Marketing LLC to discuss your digital marketing needs. Connect with our team for SEO, website development and advertising services.",
    robots: "noindex, follow",
  },

  "/thank-you": {
    title: "Thank You | Zen Marketing LLC",
    description:
      "Thank you for your interest in Zen Marketing LLC. Discover our digital marketing services and creative portfolio.",
    robots: "noindex, follow",
  },

  "/404": {
    title: "404 Page Not Found | Zen Marketing LLC",
    description:
      "The requested page could not be found. Return to the Zen Marketing LLC website to discover our services and digital marketing resources.",
    robots: "noindex, follow",
  },

  "/services/search-engine-optimization": {
    title: "Professional Search Engine Optimization Services",
    description:
      "Build organic visibility with professional SEO services from Zen Marketing LLC. Connect with your target audience and start planning your SEO strategy today.",
    robots: "noindex, follow",
  },
};

/* ========================================
   FALLBACK SEO FOR INVALID URLS
======================================== */

const notFoundSEO = pageSEO["/404"];

/* ========================================
   UPDATE META TAGS
======================================== */

function setMeta(name, content) {
  const existingTags = document.head.querySelectorAll(
    `meta[name="${name}"]`
  );

  let meta = existingTags[0];

  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", name);
    document.head.appendChild(meta);
  }

  meta.setAttribute("content", content);

  // Remove duplicate meta tags
  existingTags.forEach((tag, index) => {
    if (index > 0) tag.remove();
  });
}

/* ========================================
   UPDATE CANONICAL URL
======================================== */

function setCanonical(url) {
  const existingTags = document.head.querySelectorAll(
    'link[rel="canonical"]'
  );

  // Remove canonical if URL is unavailable
  if (!url) {
    existingTags.forEach((tag) => tag.remove());
    return;
  }

  let canonical = existingTags[0];

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", url);

  // Remove duplicate canonical tags
  existingTags.forEach((tag, index) => {
    if (index > 0) tag.remove();
  });
}

/* ========================================
   NORMALIZE PAGE PATH
======================================== */

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

/* ========================================
   MAIN SEO COMPONENT
======================================== */

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = normalizePath(pathname);

    const isKnownPage = Object.prototype.hasOwnProperty.call(
      pageSEO,
      path
    );

    const seo = isKnownPage
      ? pageSEO[path]
      : notFoundSEO;

    const isUtilityPage =
      path === "/thank-you" ||
      path === "/404" ||
      !isKnownPage;

    /* Page Title */

    document.title = seo.title;

    /* Website Language */

    document.documentElement.lang = website.language;

    /* Meta Description */

    setMeta("description", seo.description);

    /* Search Engine Indexing */

    const robots =
      !website.allowIndexing || isUtilityPage
        ? "noindex, follow"
        : seo.robots;

    setMeta("robots", robots);

    /* Canonical URL */

    const canonical =
      website.domain && !isUtilityPage
        ? `${website.domain.replace(/\/+$/, "")}${path}`
        : "";

    setCanonical(canonical);

  }, [pathname]);

  return null;
}
