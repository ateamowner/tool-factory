export type FaqItem = {
  question: string;
  answer: string;
};

export function homePageJsonLd({
  siteOrigin,
  siteName,
  siteTagline,
  featured,
  listName = "Featured tools",
}: {
  siteOrigin: string;
  siteName: string;
  siteTagline: string;
  featured: { title: string; href: string }[];
  /** Must equal the visible heading of the strip the list mirrors. */
  listName?: string;
}) {
  const siteUrl = `${siteOrigin}/`;
  const organizationId = `${siteOrigin}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteName,
        url: siteUrl,
        description: siteTagline,
      },
      {
        "@type": "WebSite",
        "@id": `${siteOrigin}/#website`,
        name: siteName,
        url: siteUrl,
        description: siteTagline,
        publisher: { "@id": organizationId },
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteOrigin}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteOrigin}/#featured-tools`,
        name: listName,
        numberOfItems: featured.length,
        itemListElement: featured.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.title,
          url: `${siteOrigin}${tool.href}`,
        })),
      },
    ],
  };
}

export function faqPageJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; href: string }[],
  siteUrl: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.href === "/" ? "" : item.href}`,
    })),
  };
}

export const APPLICATION_CATEGORY: Record<string, string> = {
  finance: "FinanceApplication",
  seo: "BusinessApplication",
  dev: "DeveloperApplication",
  convert: "UtilitiesApplication",
  home: "HomeApplication",
  math: "EducationalApplication",
};

/** One `WebApplication` (+ free `Offer`) per tool page. No ratings or reviews. */
export function webApplicationJsonLd(
  tool: { title: string; href: string; category: string },
  description: string,
  siteOrigin = "https://ateamkit.com",
) {
  const url = `${siteOrigin}${tool.href}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#webapp`,
    name: tool.title,
    url,
    description,
    applicationCategory: APPLICATION_CATEGORY[tool.category],
    operatingSystem: "Any (runs in a web browser)",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en",
    isPartOf: { "@id": `${siteOrigin}/#website` },
    publisher: { "@id": `${siteOrigin}/#organization` },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}
