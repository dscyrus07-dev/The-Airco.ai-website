export const GTM_ID =
    process.env.NEXT_PUBLIC_GTM_ID || "GTM-MHCL2XW2";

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
    "address",
    "user",
    "username",
    "token",
    "access_key",
    "password",
    "passwd",
    "secret",
]);

const PHONE_LIKE_PATTERN = /^(?:\+?\d[\d\s\-()]{7,}\d)$/;

function isPiiValue(val: string): boolean {
    const trimmed = val.trim();
    return trimmed.includes("@") || PHONE_LIKE_PATTERN.test(trimmed);
}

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
            const val = parsed.searchParams.get(key) || "";
            if (SENSITIVE_PARAM_KEYS.has(lower) || isPiiValue(val)) {
                parsed.searchParams.delete(key);
            }
        }
        return parsed.toString();
    } catch {
        return "https://theairco.ai/";
    }
}

/**
 * Safely pushes an event payload to window.dataLayer with PII keys and values removed.
 */
export function pushToDataLayer(payload: Record<string, unknown>): void {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];

    const safePayload: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(payload)) {
        if (SENSITIVE_PARAM_KEYS.has(key.toLowerCase())) continue;
        if (typeof value === "string" && key !== "event" && isPiiValue(value)) {
            continue;
        }
        safePayload[key] = value;
    }

    window.dataLayer.push(safePayload);
}
