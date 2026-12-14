import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { getJournalPost } from "@/data/journal-data";
import { getPublicCmsFn } from "@/lib/admin-fns";
import { useCmsData } from "@/lib/cms-context";

export const Route = createFileRoute("/journal/$slug")({
  loader: async ({ params }) => {
    try {
      const cms = await getPublicCmsFn();
      const post = cms.journalPosts.find((p) => p.slug === params.slug);
      if (post) return post;
    } catch {
      // fallback to static default
    }
    const post = getJournalPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article | Ultimate Graphics" }] };
    const url = `https://ultimate-graphics.netlify.app/journal/${loaderData.slug}`;
    return {
      meta: [
        { title: `${loaderData.title} | Ultimate Graphics` },
        { name: "description", content: loaderData.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.excerpt },
        { property: "og:url", content: url },
        { property: "article:published_time", content: loaderData.publishedAt },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: JournalArticlePage,
});

function JournalArticlePage() {
  const post = Route.useLoaderData();
  const { journalPosts } = useCmsData();
  const related = journalPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: "https://ultimate-graphics.netlify.app/og-image.jpg",
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: "Ultimate Graphics",
    },
    publisher: {
      "@type": "Organization",
      name: "Ultimate Graphics",
      logo: {
        "@type": "ImageObject",
        url: "https://ultimate-graphics.netlify.app/favicon.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://ultimate-graphics.netlify.app/journal/${post.slug}`,
    },
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <section className="inner-hero">
        <div className="inner-hero-grain" aria-hidden="true" />
        <div className="inner-hero-inner">
          <div className="section-kicker light">
            <span>{post.category.toUpperCase()}</span>
            <span>
              {post.publishedAt} · {post.readTime.toUpperCase()}
            </span>
          </div>
          <h1 className="journal-article-title">{post.title}</h1>
          <div className="inner-hero-bottom">
            <p>{post.excerpt}</p>
            <Link className="text-link" to="/journal">
              <ArrowLeft size={14} /> All journal articles
            </Link>
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="journal-article-shell">
          <div className="journal-article-cover">
            <img src={post.image} alt={post.imageAlt} />
          </div>

          <aside className="journal-takeaways">
            <span>KEY TAKEAWAYS</span>
            <ul>
              {post.keyTakeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </aside>

          <div className="journal-article-body">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>

          <div className="inner-cta-row">
            <Link className="button button-dark" to="/contact">
              Discuss your signage project <ArrowUpRight size={15} />
            </Link>
            <Link className="underlined-link" to="/services">
              Explore our 08 services <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="work-section">
        <div className="section-kicker light">
          <span>KEEP READING</span>
          <span>MORE FROM THE JOURNAL</span>
        </div>
        <div className="journal-related-grid">
          {related.map((item) => (
            <Link
              key={item.slug}
              to="/journal/$slug"
              params={{ slug: item.slug }}
              className="material-card"
            >
              <span>
                {item.category} · {item.readTime}
              </span>
              <h3>{item.title}</h3>
              <p>{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
