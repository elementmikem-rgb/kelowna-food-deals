import Link from "next/link";
import type { Metadata } from "next";
import { getBlogPostsForRegion, hasOwnBlogPosts } from "@/lib/blog-data";
import { NOINDEX_FOLLOW } from "@/lib/index-policy";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getCurrentRegion, getRegionBySlug } from "@/lib/regions";
import type { Language } from "@/lib/i18n";
import { getEffectiveLanguage } from "@/lib/i18n";
import { blogIndexDescription } from "@/lib/page-titles";

const content = {
  en: {
    subtitle: "Guides to what's actually going on around town.",
    sponsored: "Sponsored",
    readMore: "Read more →",
  },
  fr: {
    subtitle: "Guides sur ce qui se passe vraiment en ville.",
    sponsored: "Commandité",
    readMore: "Lire la suite →",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ region: string }>;
}): Promise<Metadata> {
  const { region: slug } = await params;
  const region = await getRegionBySlug(slug);
  if (!region) return {};
  const lang = region.language as Language;
  const ownGuides = hasOwnBlogPosts(region.slug);
  return {
    title: "Blog",
    description: blogIndexDescription(region.brandName, lang),
    // A region with no guide of its own lists only the site-wide post, whose canonical copy is under
    // Kelowna: a near-empty page. It stays live and followed, and is left out of the sitemap too.
    robots: ownGuides ? undefined : NOINDEX_FOLLOW,
    alternates: {
      canonical: `/${region.slug}/blog`,
      // Only regions with their own guides have a feed.
      types: ownGuides ? { "application/rss+xml": `/${region.slug}/blog/feed.xml` } : undefined,
    },
  };
}

function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogIndexPage() {
  const region = await getCurrentRegion();
  const lang = await getEffectiveLanguage(region);
  const posts = getBlogPostsForRegion(region.slug).sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

  return (
    <div className="flex flex-col flex-1 max-w-3xl mx-auto w-full px-4 py-6 gap-8">
      <SiteHeader active="blog" subtitle={content[lang].subtitle} />

      <div className="flex flex-col gap-6">
        {posts.map((post) => (
          <article key={post.slug} className="flex flex-col gap-1 pb-6 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-evergreen/30 bg-evergreen/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-evergreen">
                {post.category}
              </span>
              {post.sponsored && (
                <span className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-gold">
                  {content[lang].sponsored}
                </span>
              )}
              <span className="text-xs text-muted-2 font-mono-tabular">
                {formatDate(post.publishedAt)}
              </span>
            </div>
            <h2 className="font-display text-2xl text-foreground">
              <Link href={`/${region.slug}/blog/${post.slug}`} className="hover:underline">
                {post.title}
              </Link>
            </h2>
            <p className="text-sm text-muted">{post.excerpt}</p>
            <Link
              href={`/${region.slug}/blog/${post.slug}`}
              className="text-sm text-accent-dim underline self-start mt-1"
            >
              {content[lang].readMore}
            </Link>
          </article>
        ))}
      </div>

      <SiteFooter />
    </div>
  );
}
