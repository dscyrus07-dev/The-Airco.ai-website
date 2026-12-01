export const GTM_ID =
    process.env.NEXT_PUBLIC_GTM_ID || "GTM-REPLACE_WITH_OUR_CONTAINER_ID";

// Reference only — configured inside the GTM container's Google Tag, never hardcoded as a separate gtag.js script.
export const GA4_MEASUREMENT_ID_REFERENCE = "G-PQE8BQHBTQ";

const SENSITIVE_PARAM_KEYS = new Set([
    "name",
    "fullname",
    "first_name",
    "last_name",
    "email",
    "e-mail",
    "mail",
    "replyto",
    "phone",
    "tel",
    "mobile",
    "whatsapp",
    "message",
    "company",
    "token",
    "access_key",
    "password",
    "passwd",
    "secret",
]);

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
    }
}

/**
 * Strips any query parameters that could contain PII or secrets before
 * a URL is sent to the GTM dataLayer.
 */
export function sanitizeUrlForAnalytics(rawUrl: string): string {
    try {
        const parsed = new URL(rawUrl, "https://theairco.ai");
        for (const key of Array.from(parsed.searchParams.keys())) {
            const lower = key.toLowerCase();
            if (
                SENSITIVE_PARAM_KEYS.has(lower) ||
                parsed.searchParams.get(key)?.includes("@")
            ) {
                parsed.searchParams.delete(key);
            }
        }
        return parsed.toString();
    } catch {
        return "https://theairco.ai/";
    }
}

/**
 * Safely pushes an event payload to window.dataLayer with PII keys removed.
 */
export function pushToDataLayer(payload: Record<string, unknown>): void {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];

    const safePayload: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(payload)) {
        if (SENSITIVE_PARAM_KEYS.has(key.toLowerCase())) continue;
        if (typeof value === "string" && value.includes("@") && key !== "event") {
            continue;
        }
        safePayload[key] = value;
    }

    window.dataLayer.push(safePayload);
}
