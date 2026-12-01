import type { Product } from "@/lib/data/products";
import type { Industry } from "@/lib/data/industries";

export const SITE_URL = "https://theairco.ai";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function toAbsoluteUrl(path = "/"): string {
    if (path.startsWith("http://") || path.startsWith("https://")) {
        return path;
    }
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    const withSlash = cleanPath.endsWith("/") ? cleanPath : `${cleanPath}/`;
    return `${SITE_URL}${withSlash}`;
}

export function buildOrganizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": ORG_ID,
        name: "AiRCO",
        legalName: "AI Revolution Company Pvt Ltd",
        url: `${SITE_URL}/`,
        logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/logo.png`,
        },
        description:
            "AiRCO — AI Revolution Company Pvt Ltd — is a Mumbai-based enterprise AI and data intelligence company transforming raw, unstructured data across video, audio, documents, text, conversations, and operations into structured, actionable intelligence.",
        areaServed: {
            "@type": "Country",
            name: "India",
        },
        address: {
            "@type": "PostalAddress",
            addressLocality: "Mumbai",
            addressCountry: "IN",
        },
        contactPoint: [
            {
                "@type": "ContactPoint",
                contactType: "customer service",
                email: "info@the-airco.com",
                availableLanguage: ["English"],
            },
            {
                "@type": "ContactPoint",
                contactType: "sales",
                email: "sales@the-airco.com",
                availableLanguage: ["English"],
            },
        ],
    };
}

export function buildWebsiteSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "AiRCO",
        url: `${SITE_URL}/`,
        description:
            "Enterprise AI & Data Intelligence platform by AiRCO (AI Revolution Company Pvt Ltd), Mumbai, India.",
        inLanguage: "en-IN",
        publisher: {
            "@id": ORG_ID,
        },
    };
}

export function buildBreadcrumbSchema(
    items: { name: string; path: string }[],
    idUrl?: string
) {
    return {
        "@type": "BreadcrumbList",
        ...(idUrl ? { "@id": `${idUrl}#breadcrumb` } : {}),
        itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            item: toAbsoluteUrl(item.path),
        })),
    };
}

export function buildAboutPageSchema() {
    const pageUrl = toAbsoluteUrl("/about/");
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "AboutPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: "About AiRCO | Data Should Be Understood, Not Just Stored",
                description:
                    "AiRCO — AI Revolution Company Pvt Ltd, Mumbai — is a data analytics company specialising in transforming raw, unstructured data into meaningful, structured information.",
                isPartOf: { "@id": WEBSITE_ID },
                about: { "@id": ORG_ID },
                mainEntity: { "@id": ORG_ID },
                breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
                inLanguage: "en-IN",
            },
            buildBreadcrumbSchema(
                [
                    { name: "Home", path: "/" },
                    { name: "About", path: "/about/" },
                ],
                pageUrl
            ),
        ],
    };
}

export function buildContactPageSchema() {
    const pageUrl = toAbsoluteUrl("/contact/");
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ContactPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: "Contact AiRCO | Let's Talk About Your Data",
                description:
                    "Get in touch with AiRCO (AI Revolution Company Pvt Ltd) in Mumbai, India to discuss enterprise AI solutions across video, audio, documents, conversations, and data centre infrastructure.",
                isPartOf: { "@id": WEBSITE_ID },
                about: { "@id": ORG_ID },
                mainEntity: { "@id": ORG_ID },
                breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
                inLanguage: "en-IN",
            },
            buildBreadcrumbSchema(
                [
                    { name: "Home", path: "/" },
                    { name: "Contact", path: "/contact/" },
                ],
                pageUrl
            ),
        ],
    };
}

export function buildSolutionsPageSchema(products: Product[]) {
    const pageUrl = toAbsoluteUrl("/solutions/");
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: "Solutions | Intelligence for Every Kind of Data — AiRCO",
                description:
                    "AiRCO's solutions are organised around the type of data they work with — video, audio, documents and text, conversational AI, autonomous agents, and data centre infrastructure.",
                isPartOf: { "@id": WEBSITE_ID },
                about: { "@id": ORG_ID },
                breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
                inLanguage: "en-IN",
                mainEntity: {
                    "@type": "ItemList",
                    itemListElement: products.map((product, index) => ({
                        "@type": "ListItem",
                        position: index + 1,
                        name: product.name,
                        url: toAbsoluteUrl(`/products/${product.slug}/`),
                    })),
                },
            },
            buildBreadcrumbSchema(
                [
                    { name: "Home", path: "/" },
                    { name: "Solutions", path: "/solutions/" },
                ],
                pageUrl
            ),
        ],
    };
}

export function buildWhyAircoPageSchema() {
    const pageUrl = toAbsoluteUrl("/why-airco/");
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: "Why AiRCO | One Intelligence Layer, Across Every Kind of Data",
                description:
                    "Enterprises don't have a data shortage. They have an intelligence problem. AiRCO brings video, audio, documents, conversations, text, and operational systems into a unified intelligence layer.",
                isPartOf: { "@id": WEBSITE_ID },
                about: { "@id": ORG_ID },
                breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
                inLanguage: "en-IN",
            },
            buildBreadcrumbSchema(
                [
                    { name: "Home", path: "/" },
                    { name: "Why AiRCO", path: "/why-airco/" },
                ],
                pageUrl
            ),
        ],
    };
}

export function buildProductPageSchema(product: Product) {
    const pageUrl = toAbsoluteUrl(`/products/${product.slug}/`);
    const serviceId = `${pageUrl}#service`;

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: `${product.name} | ${product.tagline} — AiRCO`,
                description: product.description,
                isPartOf: { "@id": WEBSITE_ID },
                mainEntity: { "@id": serviceId },
                breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
                inLanguage: "en-IN",
            },
            {
                "@type": "Service",
                "@id": serviceId,
                name: product.name,
                serviceType: product.category,
                description: `${product.description} ${product.solution}`,
                url: pageUrl,
                provider: { "@id": ORG_ID },
                areaServed: {
                    "@type": "Country",
                    name: "India",
                },
                audience: product.industries.map((ind) => ({
                    "@type": "BusinessAudience",
                    name: ind,
                })),
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: `${product.name} Capabilities`,
                    itemListElement: product.capabilities.map((cap, idx) => ({
                        "@type": "ListItem",
                        position: idx + 1,
                        name: cap,
                    })),
                },
            },
            buildBreadcrumbSchema(
                [
                    { name: "Home", path: "/" },
                    { name: "Solutions", path: "/solutions/" },
                    { name: product.name, path: `/products/${product.slug}/` },
                ],
                pageUrl
            ),
        ],
    };
}

export function buildIndustryPageSchema(
    industry: Industry,
    relevantProducts: Product[]
) {
    const pageUrl = toAbsoluteUrl(`/industries/${industry.slug}/`);

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: `${industry.name} | ${industry.headline} — AiRCO`,
                description: `${industry.intro} ${industry.howAiRCoHelps}`,
                isPartOf: { "@id": WEBSITE_ID },
                about: {
                    "@type": "Thing",
                    name: `${industry.name} AI & Data Intelligence Solutions`,
                    description: industry.howAiRCoHelps,
                },
                audience: {
                    "@type": "BusinessAudience",
                    name: industry.name,
                },
                mentions: relevantProducts.map((p) => ({
                    "@type": "Service",
                    "@id": `${toAbsoluteUrl(`/products/${p.slug}/`)}#service`,
                    name: p.name,
                    url: toAbsoluteUrl(`/products/${p.slug}/`),
                    serviceType: p.category,
                    provider: { "@id": ORG_ID },
                })),
                breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
                inLanguage: "en-IN",
            },
            buildBreadcrumbSchema(
                [
                    { name: "Home", path: "/" },
                    { name: "Industries", path: "/why-airco/" },
                    { name: industry.name, path: `/industries/${industry.slug}/` },
                ],
                pageUrl
            ),
        ],
    };
}
