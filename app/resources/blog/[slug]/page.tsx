import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, ChevronRight, User } from "lucide-react";
import { BLOG_ARTICLES } from "../articles";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Article Not Found | DigitalRakshak Blog" };
  }

  return {
    title: `${article.title} | DigitalRakshak Blog`,
    description: article.excerpt,
    alternates: {
      canonical: `/resources/blog/${article.slug}`,
    },
    openGraph: {
      title: `${article.title} | DigitalRakshak Blog`,
      description: article.excerpt,
      url: `https://digitalrakshak.com/resources/blog/${article.slug}`,
      type: "article",
      publishedTime: article.publishedDate,
      modifiedTime: article.updatedDate,
      authors: [article.author],
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "DigitalRakshak",
    },
    datePublished: article.publishedDate,
    dateModified: article.updatedDate,
    mainEntityOfPage: `https://digitalrakshak.com/resources/blog/${article.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://digitalrakshak.com" },
      { "@type": "ListItem", position: 2, name: "Resources", item: "https://digitalrakshak.com/resources/blog" },
      { "@type": "ListItem", position: 3, name: "Blog", item: "https://digitalrakshak.com/resources/blog" },
      {
        "@type": "ListItem",
        position: 4,
        name: article.title,
        item: `https://digitalrakshak.com/resources/blog/${article.slug}`,
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-[#02050f] text-white pt-24 sm:pt-28 pb-16 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="max-w-[1040px] mx-auto px-[5%] lg:px-6 space-y-8">
        {/* Breadcrumb: Home -> Resources -> Blog -> Article title */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-white/60">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/resources/blog" className="hover:text-white transition-colors">
            Resources
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/resources/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#76bbf8] font-medium truncate max-w-[300px] sm:max-w-none">
            {article.title}
          </span>
        </nav>

        {/* Header */}
        <header className="space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#76bbf8] bg-blue-500/10 border border-blue-400/30 px-3.5 py-1 rounded-full">
            {article.displayCategory}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed">
            {article.intro}
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#76bbf8]" />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#76bbf8]" />
              Published: {article.publishedDate}
            </span>
            <span>Updated: {article.updatedDate}</span>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative w-full aspect-[16/9] rounded-[24px] overflow-hidden border border-white/15 shadow-2xl">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Table of Contents */}
        {article.sections.length > 1 && (
          <div className="rounded-2xl bg-[#070e20]/85 border border-white/10 p-5 sm:p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#76bbf8] mb-3">
              Table of Contents
            </h2>
            <ul className="space-y-2 text-sm text-white/80">
              {article.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="hover:text-[#76bbf8] transition-colors">
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Article Body (H2 / H3) */}
        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                {section.heading}
              </h2>

              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {p}
                </p>
              ))}

              {section.bullets && (
                <ul className="space-y-2.5 pl-1">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-white/80">
                      <span className="w-2 h-2 rounded-full bg-[#76bbf8] shrink-0 mt-2" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.subsections && (
                <div className="grid sm:grid-cols-2 gap-4 pt-1">
                  {section.subsections.map((sub, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#070e20]/80 border border-white/10 p-5 space-y-2"
                    >
                      <h3 className="text-lg font-semibold text-white">{sub.heading}</h3>
                      {sub.paragraphs.map((sp, sIdx) => (
                        <p key={sIdx} className="text-xs sm:text-sm text-white/75 leading-relaxed">
                          {sp}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Relevant Internal Links */}
        <div className="rounded-2xl bg-[#070e20]/80 border border-white/10 p-6 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#76bbf8]">
            Related DigitalRakshak Solutions
          </h2>
          <div className="flex flex-wrap gap-3">
            {article.internalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-400/40 text-xs sm:text-sm font-semibold text-white transition-all"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#76bbf8]" />
              </Link>
            ))}
          </div>
        </div>

        {/* Closing CTA */}
        <div className="rounded-[28px] bg-gradient-to-r from-[#0d1c3e] via-[#091530] to-[#120f2e] border border-blue-500/30 p-7 sm:p-10 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {article.closingCtaTitle}
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
            {article.closingCtaDescription}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-[#B0DAFF] hover:bg-[#76bbf8] text-[#0a1e36] font-bold px-7 py-3 rounded-[14px] text-sm transition-all"
            >
              <span>Book a Meeting</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/resources/blog"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold px-7 py-3 rounded-[14px] text-sm transition-all"
            >
              <span>Back to All Blogs</span>
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        <section className="pt-4 space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Related Articles</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/resources/blog/${rel.slug}`}
                className="group rounded-2xl bg-[#070e20]/80 hover:bg-[#0c142b] border border-white/10 hover:border-blue-400/40 p-5 flex flex-col justify-between gap-3 transition-all"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#76bbf8] font-mono">
                    {rel.displayCategory}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-300 mt-1.5 leading-snug">
                    {rel.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#76bbf8]">
                  Read More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
