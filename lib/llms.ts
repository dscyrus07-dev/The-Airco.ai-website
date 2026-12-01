import { products } from "@/lib/data/products";
import { industries } from "@/lib/data/industries";
import { solutionCategories } from "@/lib/data/solutions";
import { SITE_URL } from "@/lib/schema";

export function generateLlmsTxt(): string {
    const lines: string[] = [
        "# AiRCO",
        "",
        "> AiRCO (AI Revolution Company Pvt Ltd) is a Mumbai-based enterprise AI and data intelligence company that transforms raw, unstructured data — across video, audio, documents, text, conversations, and operations — into a single, structured intelligence layer so teams can see clearly and decide faster.",
        "",
        "## Core Pages",
        "",
        `- [Home](${SITE_URL}/): Enterprise AI & Data Intelligence platform overview, data pipeline, and capabilities.`,
        `- [About AiRCO](${SITE_URL}/about/): Company background (AI Revolution Company Pvt Ltd, Mumbai, India), approach, client traction, and ISO/IEC 27001:2022, GDPR, MSME & DPIIT certifications.`,
        `- [Solutions](${SITE_URL}/solutions/): Overview of AiRCO's 10 solutions organised across 6 data intelligence categories.`,
        `- [Why AiRCO](${SITE_URL}/why-airco/): Architecture and philosophy behind AiRCO's multimodal enterprise intelligence layer.`,
        `- [Contact](${SITE_URL}/contact/): Contact AiRCO (info@the-airco.com, sales@the-airco.com) to schedule a demo, request pricing, or reach technical support.`,
        "",
        "## Solutions",
        "",
        ...products.map(
            (p) =>
                `- [${p.name}](${SITE_URL}/products/${p.slug}/): ${p.description}`
        ),
        "",
        "## Industries",
        "",
        ...industries.map(
            (i) =>
                `- [${i.name}](${SITE_URL}/industries/${i.slug}/): ${i.intro} ${i.howAiRCoHelps}`
        ),
        "",
        "## Optional",
        "",
        `- [Full Documentation for LLMs](${SITE_URL}/llms-full.txt): Complete product capabilities, workflows, use cases, and industry mappings.`,
        `- [Sitemap](${SITE_URL}/sitemap.xml): Canonical XML sitemap of all indexable pages.`,
        "",
    ];

    return lines.join("\n");
}

export function generateLlmsFullTxt(): string {
    const lines: string[] = [
        "# AiRCO — Complete Reference for Answer Engines & LLMs",
        "",
        "> AiRCO (AI Revolution Company Pvt Ltd), headquartered in Mumbai, India, builds enterprise AI and data intelligence software and services across video, audio, documents, conversations, autonomous agents, and data centre infrastructure.",
        "",
        "## Organization Facts",
        "",
        "- Brand Name: AiRCO",
        "- Legal Entity: AI Revolution Company Pvt Ltd",
        "- Headquarters: Mumbai, India",
        "- Website: https://theairco.ai/",
        "- Contact Emails: info@the-airco.com, sales@the-airco.com",
        "- Certifications & Recognition:",
        "  - ISO/IEC 27001:2022 (Information Security Management System, Certificate No. 305026010959IS, QRO Certification LLP, valid to 08 Jan 2029)",
        "  - GDPR Compliance (General Data Protection Regulation, Certificate No. 2026010919, Eurocert Inspection Ltd, valid to 08 Jan 2029)",
        "  - MSME Udyam Registration (UDYAM-MH-18-0510961, Ministry of MSME, Govt. of India)",
        "  - DPIIT Startup India Recognition (DIPP238628, DPIIT, Govt. of India, valid to 30 Jan 2035)",
        "- Certified Scope: Video intelligence, video analytics, and data analytics services across Collection, Processing, Storage, and Analysis.",
        "",
        "## Solution Categories",
        "",
        ...solutionCategories.map(
            (cat) => `- **${cat.name}**: ${cat.description}`
        ),
        "",
        "## Solutions (Detailed)",
        "",
    ];

    for (const p of products) {
        lines.push(`### ${p.name} (${p.category})`);
        lines.push(`- URL: ${SITE_URL}/products/${p.slug}/`);
        lines.push(`- Tagline: ${p.tagline}`);
        lines.push(`- Summary: ${p.description}`);
        lines.push(`- Problem Solved: ${p.problem}`);
        lines.push(`- How AiRCO Solves It: ${p.solution}`);
        lines.push(
            `- End-to-End Process: ${p.process
                .map((s, idx) => `${idx + 1}. ${s.title} (${s.description})`)
                .join(" -> ")}`
        );
        lines.push(`- Capabilities: ${p.capabilities.join("; ")}`);
        lines.push(`- Use Cases: ${p.useCases.join("; ")}`);
        lines.push(`- Business Value: ${p.businessValue}`);
        lines.push(`- Target Industries: ${p.industries.join(", ")}`);
        lines.push("");
    }

    lines.push("## Industries Served (Detailed)");
    lines.push("");

    for (const ind of industries) {
        lines.push(`### ${ind.name}`);
        lines.push(`- URL: ${SITE_URL}/industries/${ind.slug}/`);
        lines.push(`- Headline: ${ind.headline}`);
        lines.push(`- Challenge: ${ind.intro}`);
        lines.push(`- How AiRCO Helps: ${ind.howAiRCoHelps}`);
        lines.push(`- Key Use Cases: ${ind.useCases.join("; ")}`);
        lines.push("");
    }

    return lines.join("\n");
}
