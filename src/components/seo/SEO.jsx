
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/* =========================================
   01. GLOBAL WEBSITE SETTINGS
========================================= */

const website = {
  name: "Zen Marketing LLC",
  domain: "",
  language: "en-US",
  allowIndexing: false,

  defaultTitle: "Zen Marketing LLC",

  defaultDescription:
    "Zen Marketing LLC provides professional digital marketing and website development services.",
};

/* =========================================
   02. PAGE SPECIFIC SEO
========================================= */

const pageSEO = {

  /* HOMEPAGE */

  "/": {
    title: "Digital Marketing Agency | Zen Marketing LLC",
    description:
      "Grow your business with Zen Marketing LLC. Our digital marketing services include SEO, Google Ads, social media marketing and website development.",
    canonical: "/",
    robots: "index, follow",
  },

  /* ABOUT US */

  "/about": {
    title: "About Our Marketing Agency | Zen Marketing LLC",
    description:
      "Learn about Zen Marketing LLC and our approach to digital marketing, website development and business growth.",
    canonical: "/about",
    robots: "noindex, follow",
  },

  /* SERVICES */

  "/services": {
    title: "Digital Marketing Services | Zen Marketing LLC",
    description:
      "Discover our digital marketing services including SEO, Google Ads, social media marketing and website development.",
    canonical: "/services",
    robots: "noindex, follow",
  },

  /* PORTFOLIO */

  "/portfolio": {
    title: "Digital Marketing Portfolio | Zen Marketing LLC",
    description:
      "View our website development and digital marketing projects at Zen Marketing LLC.",
    canonical: "/portfolio",
    robots: "noindex, follow",
  },

  /* BLOG */

  "/blog": {
    title: "Digital Marketing Blog | Zen Marketing LLC",
    description:
      "Read practical articles about SEO, Google Ads, website development and digital marketing.",
    canonical: "/blog",
    robots: "noindex, follow",
  },

  /* CONTACT */

  "/contact": {
    title: "Contact Our Team | Zen Marketing LLC",
    description:
      "Contact Zen Marketing LLC to discuss your website development and digital marketing needs.",
    canonical: "/contact",
    robots: "noindex, follow",
  },

  /* ADD NEW PAGE SEO BELOW */

};

/* =========================================
   03. META TAG MANAGEMENT
========================================= */

function setMeta(name, content) {
  const tags = document.head.querySelectorAll(
    `meta[name="${name}"]`
  );

  if (!content) {
    tags.forEach((tag) => tag.remove());
    return;
  }

  let tag = tags[0];

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);

  Array.from(tags)
    .slice(1)
    .forEach((duplicate) => duplicate.remove());
}

/* =========================================
   04. CANONICAL URL MANAGEMENT
========================================= */

function setCanonical(path) {
  const links = document.head.querySelectorAll(
    'link[rel="canonical"]'
  );

  if (!website.domain || !path) {
    links.forEach((link) => link.remove());
    return;
  }

  let link = links[0];

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute(
    "href",
    new URL(path, website.domain).href
  );

  Array.from(links)
    .slice(1)
    .forEach((duplicate) => duplicate.remove());
}

/* =========================================
   05. AUTOMATIC SEO MANAGEMENT
========================================= */

export default function SEO() {
  const { pathname } = useLocation();

  const currentPath =
    pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    const seo = {
      title: website.defaultTitle,
      description: website.defaultDescription,
      canonical: "",
      robots: "noindex, follow",
      ...pageSEO[currentPath],
    };

    // Page title
    document.title = seo.title;

    // Website language
    document.documentElement.lang = website.language;

    // Meta description
    setMeta("description", seo.description);

    // Robots
    setMeta(
      "robots",
      website.allowIndexing
        ? seo.robots
        : "noindex, follow"
    );

    // Canonical URL
    setCanonical(seo.canonical);

  }, [currentPath]);

  return null;
}
