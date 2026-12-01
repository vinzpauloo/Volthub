import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getResourceBySlug, resources } from "@/app/(home)/components/homeData";
import BlogDetail from "./components/BlogDetail";
import LayoutContainer from "@/components/layout/LayoutContainer";
import { jsonLd, seo, faqJsonLd } from "@/lib/seo";

const blogContent: Record<string, { author?: string; date?: string; modifiedDate?: string; readingTime?: string }> = {
  "ev-charging-trends-philippines-2025": {
    author: "VoltHub Energy Team",
    date: "2025-01-28",
    readingTime: "5 mins",
  },
  "ev-charging-infrastructure-future-of-transportation": {
    author: "VoltHub Mobility Team",
    date: "2025-01-28",
    readingTime: "8 mins",
  },
  "smart-grid-integration-powering-the-future": {
    author: "VoltHub Technology Team",
    date: "2025-01-28",
    readingTime: "6 mins",
  },
  "commercial-energy-solutions-business-guide": {
    author: "VoltHub Commercial Team",
    date: "2025-01-28",
    readingTime: "7 mins",
  },
  "the-billion-peso-ev-charging-opportunity-in-the-philippines": {
    author: "VoltHub Investment Team",
    date: "2026-05-23",
    readingTime: "5 mins",
  },
  "ev-charger-cost-installation-philippines": {
    author: "VoltHub Energy Team",
    date: "2026-09-05",
    modifiedDate: "2026-09-21",
    readingTime: "9 mins",
  },
  "ev-charging-cost-philippines-home-vs-public": {
    author: "VoltHub Energy Team",
    date: "2026-09-21",
    readingTime: "8 mins",
  },
  "home-ev-charger-meralco-upgrade-permit-philippines": {
    author: "VoltHub Energy Team",
    date: "2026-09-21",
    readingTime: "9 mins",
  },
  "ev-charger-suppliers-philippines": {
    author: "VoltHub Energy Team",
    date: "2026-09-29",
    readingTime: "11 mins",
  },
  "best-ev-charging-apps-philippines": {
    author: "VoltHub Mobility Team",
    date: "2026-09-30",
    readingTime: "10 mins",
  },
  "best-home-ev-charger-brand-philippines": {
    author: "VoltHub Energy Team",
    date: "2026-09-05",
    readingTime: "8 mins",
  },
  "how-to-start-ev-charging-station-business-philippines": {
    author: "VoltHub Energy Team",
    date: "2026-12-01",
    readingTime: "9 mins",
  },
};

function truncateDescription(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function getArticleMeta(slug: string) {
  return blogContent[slug] || {
    author: "VoltHub Team",
    date: new Date().toISOString().split("T")[0],
    readingTime: "5 mins",
  };
}

export async function generateStaticParams() {
  return resources
    .filter((resource) => resource.slug)
    .map((resource) => ({
      slug: resource.slug!,
    }));
}

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.volthub.ph";
  const articleUrl = `${siteUrl}/blog/${slug}`;
  const imageUrl = resource.image.startsWith("http") ? resource.image : `${siteUrl}${resource.image}`;

  const articleMeta = getArticleMeta(slug);
  const metaDescription = truncateDescription(resource.description);

  return {
    title: resource.seoTitle ?? resource.title,
    description: metaDescription,
    keywords: [
      resource.type.toLowerCase(),
      "energy storage",
      "EV charging",
      "solar energy",
      "renewable energy",
      "VoltHub",
      ...resource.title.toLowerCase().split(" ").slice(0, 5),
    ],
    authors: articleMeta.author ? [{ name: articleMeta.author }] : undefined,
    openGraph: {
      title: resource.title,
      description: resource.description,
      url: articleUrl,
      siteName: "VoltHub Energy",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: resource.imageAlt || resource.title,
        },
      ],
      type: "article",
      publishedTime: articleMeta.date || undefined,
      modifiedTime: articleMeta.modifiedDate || articleMeta.date || undefined,
      authors: articleMeta.author ? [articleMeta.author] : undefined,
      section: resource.type,
    },
    twitter: {
      card: "summary_large_image",
      title: resource.title,
      description: resource.description,
      images: [imageUrl],
      creator: "@VoltHubEnergy",
    },
    alternates: {
      canonical: articleUrl,
    },
    other: {
      ...(articleMeta.author && { "article:author": articleMeta.author }),
      ...(articleMeta.date && { "article:published_time": articleMeta.date }),
      ...((articleMeta.modifiedDate || articleMeta.date) && {
        "article:modified_time": articleMeta.modifiedDate || articleMeta.date,
      }),
      ...(articleMeta.readingTime && { "article:reading_time": articleMeta.readingTime }),
      "article:section": resource.type,
    },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  const articleMeta = getArticleMeta(slug);
  const articleUrl = `${seo.siteUrl}/blog/${slug}`;
  const imageUrl = resource.image.startsWith("http")
    ? resource.image
    : `${seo.siteUrl}${resource.image}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: resource.title,
    description: resource.description,
    image: imageUrl,
    url: articleUrl,
    datePublished: articleMeta.date,
    dateModified: articleMeta.modifiedDate || articleMeta.date,
    author: {
      "@type": "Organization",
      name: articleMeta.author || "VoltHub Team",
    },
    publisher: {
      "@id": `${seo.siteUrl}/#organization`,
    },
    mainEntityOfPage: articleUrl,
  };

  const resourceFaqs = (resource as { faqs?: Array<{ question: string; answer: string }> }).faqs;

  return (
    <main className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-50">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
      />
      {resourceFaqs && resourceFaqs.length > 0 && (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(resourceFaqs)) }}
        />
      )}
      <LayoutContainer className="py-8 md:py-12 lg:py-16">
        <BlogDetail resource={resource} />
      </LayoutContainer>
    </main>
  );
}
