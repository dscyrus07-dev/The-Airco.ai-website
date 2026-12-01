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
    const isInitialLoad = useRef(true);

    useEffect(() => {
        if (!pathname) return;

        if (isInitialLoad.current) {
            isInitialLoad.current = false;
            return;
        }

        const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
        const safeLocation =
            typeof window !== "undefined"
                ? sanitizeUrlForAnalytics(window.location.href)
                : `https://theairco.ai${normalizedPath}`;

        pushToDataLayer({
            event: "spa_page_view",
            page_path: normalizedPath,
            page_location: safeLocation,
            page_title: typeof document !== "undefined" ? document.title : "",
        });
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
