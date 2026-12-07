
import BlogHero from "../sections/blog/BlogHero";
import BlogFeatured from "../sections/blog/BlogFeatured";
import BlogCategories from "../sections/blog/BlogCategories";
import BlogCTA from "../sections/blog/BlogCTA";

export default function Blog() {
  return (
    <main id="blog" className="blog-page">

      {/* 01. Hero Section */}
      <BlogHero />

      {/* 02. Featured Articles */}
      <BlogFeatured />

      {/* 03. Categories & Blog Articles */}
      <BlogCategories />

      {/* 04. Final CTA */}
      <BlogCTA />

    </main>
  );
}
