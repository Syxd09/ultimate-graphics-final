import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { useCmsData } from "@/lib/cms-context";
import { buildBreadcrumbSchema, buildPageHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/journal/")({
  head: () =>
    buildPageHead({
      title: "Journal & Signage Guides | Ultimate Graphics — Bengaluru",
      description:
        "Practical guides on LED signage, ACP cladding, vehicle wraps, CNC & laser-cut letters, and storefront visibility from Ultimate Graphics in Bengaluru.",
      path: "/journal",
      keywords:
        "signage guide Bengaluru, LED board buying guide, vehicle wrap durability India, CNC vs laser cutting signage, storefront letter size guide",
    }),
  component: JournalIndexPage,
});

function JournalIndexPage() {
  const { journalPosts } = useCmsData();
  const categories = ["All", ...Array.from(new Set(journalPosts.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? journalPosts
      : journalPosts.filter((post) => post.category === activeCategory);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Journal", path: "/journal" },
  ]);
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Ultimate Graphics Journal — Signage & Fabrication Guides",
    url: `${SITE_URL}/journal`,
    publisher: { "@id": `${SITE_URL}/#localbusiness` },
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, blogSchema]) }}
      />
      <PageHero
        kickerLeft="07 / JOURNAL & GUIDES"
        kickerRight="SHOP-FLOOR NOTES"
        title={
          <>
            FIELD NOTES ON
            <br />
            <span className="gradient-text">SIGNAGE &amp; CRAFT.</span>
          </>
        }
        lead="Practical guides on LED illumination, vehicle branding, CNC routing, and material durability—written from 16 years of building signs in Bengaluru."
      />

      <section className="intro-section">
        <div className="section-kicker">
          <span>{filtered.length} ARTICLES</span>
          <span>BENGALURU SIGNAGE INSIGHTS</span>
        </div>

        <div className="journal-filter-bar" role="tablist" aria-label="Filter journal by topic">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={activeCategory === category ? "journal-pill is-active" : "journal-pill"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="journal-grid">
          {filtered.map((post, index) => (
            <article className="journal-card" key={post.slug}>
              <Link to="/journal/$slug" params={{ slug: post.slug }} className="journal-card-media">
                <img src={post.image} alt={post.imageAlt} loading="lazy" />
                <span className="project-index">0{index + 1}</span>
                <span className="project-open">
                  <ArrowUpRight size={19} />
                </span>
              </Link>

              <div className="journal-card-body">
                <div className="journal-card-meta">
                  <span>{post.category}</span>
                  <span>
                    {post.publishedAt} · {post.readTime}
                  </span>
                </div>

                <h2>
                  <Link to="/journal/$slug" params={{ slug: post.slug }}>
                    {post.title}
                  </Link>
                </h2>
                <p>{post.excerpt}</p>

                <Link className="underlined-link" to="/journal/$slug" params={{ slug: post.slug }}>
                  Read article <ArrowUpRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
