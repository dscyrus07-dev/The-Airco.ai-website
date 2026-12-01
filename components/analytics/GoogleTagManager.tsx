"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { GTM_ID, pushToDataLayer, sanitizeUrlForAnalytics } from "@/lib/analytics";

/**
 * Tracks SPA client-side route changes in Next.js App Router without firing
 * a duplicate event on initial page load (which GTM's gtm.js handles).
 */
export function GTMPageViewTracker() {
    const pathname = usePathname();
    const lastTrackedPath = useRef<string | null>(null);

    useEffect(() => {
        if (!pathname) return;

        const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;

        // Skip initial page load (handled automatically by GTM's gtm.js bootstrap)
        if (lastTrackedPath.current === null) {
            lastTrackedPath.current = normalizedPath;
            return;
        }

        // Guard against duplicate triggers on the same route
        if (lastTrackedPath.current === normalizedPath) {
            return;
        }
        lastTrackedPath.current = normalizedPath;

        const rafId = window.requestAnimationFrame(() => {
            const safeLocation = sanitizeUrlForAnalytics(window.location.href);
            pushToDataLayer({
                event: "spa_page_view",
                page_path: normalizedPath,
                page_location: safeLocation,
                page_title: document.title || "",
            });
        });

        return () => window.cancelAnimationFrame(rafId);
    }, [pathname]);

    return null;
}

/**
 * Server-renderable GTM <head> inline bootstrap script.
 */
export function GTMHeadScript() {
    const gtmBootstrap = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;

    return (
        <script
            id="gtm-head-script"
            dangerouslySetInnerHTML={{ __html: gtmBootstrap }}
        />
    );
}

/**
 * Server-renderable GTM <body> <noscript> fallback iframe.
 */
export function GTMNoScript() {
    return (
        <noscript>
            <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
            />
        </noscript>
    );
}
