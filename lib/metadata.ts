import { Metadata } from "next";
import {
    SITE_URL,
    toAbsoluteUrl,
    buildOrganizationSchema,
    buildWebsiteSchema,
} from "@/lib/schema";

export const siteConfig = {
    name: "AiRCO",
    description:
        "AiRCO — AI Revolution Company Pvt Ltd — turns your organisation's fragmented data into structured, actionable intelligence across video, audio, documents, text, and conversations.",
    url: SITE_URL,
    ogImage: `${SITE_URL}/images/og-image.png`,
};

export const keywords = [
    // Brand & Entity
    "AiRCO",
    "AI Revolution Company Pvt Ltd",
    "Enterprise AI India",
    "Data intelligence platform",

    // Solutions
    "Airco Secure",
    "Airco VMS",
    "Airco Geetika",
    "Airco Insights",
    "Airco Chatbot",
    "Airco Tendermate",
    "Airco LeadGen",
    "Data Centre Consultation",
    "Data Centre Maintenance",
    "Data Centre Feasibility Study",

    // Capability & Category Keywords
    "AI video surveillance for existing CCTV",
    "video management system",
    "speech and audio intelligence",
    "AI bank statement analysis tool India",
    "tender document compliance AI",
    "conversational AI assistant",
    "autonomous AI lead generation",
    "data centre infrastructure advisory",
];

export function constructMetadata({
    title = `${siteConfig.name} | Enterprise AI & Data Intelligence`,
    description = siteConfig.description,
    path = "/",
    image = siteConfig.ogImage,
    icons = "/favicon.ico",
    noIndex = false,
}: {
    title?: string;
    description?: string;
    path?: string;
    image?: string;
    icons?: string;
    noIndex?: boolean;
} = {}): Metadata {
    const canonicalUrl = toAbsoluteUrl(path);

    return {
        title,
        description,
        keywords,
        authors: [
            {
                name: "AiRCO",
                url: `${siteConfig.url}/`,
            },
        ],
        creator: "AiRCO",
        publisher: "AiRCO",
        openGraph: {
            type: "website",
            locale: "en_IN",
            url: canonicalUrl,
            title,
            description,
            siteName: siteConfig.name,
            images: [
                {
                    url: image,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
        icons,
        metadataBase: new URL(siteConfig.url),
        robots: {
            index: !noIndex,
            follow: !noIndex,
            googleBot: {
                index: !noIndex,
                follow: !noIndex,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        alternates: {
            canonical: canonicalUrl,
        },
    };
}

export const organizationSchema = buildOrganizationSchema();
export const websiteSchema = buildWebsiteSchema();
