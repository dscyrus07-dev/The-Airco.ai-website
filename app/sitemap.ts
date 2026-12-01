import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { industries } from "@/lib/data/industries";

const BASE_URL = "https://theairco.ai";

export const dynamic = "force-static";

function getFileLastModified(relativeFilePath: string): Date {
    try {
        const fullPath = path.join(process.cwd(), relativeFilePath);
        return fs.statSync(fullPath).mtime;
    } catch {
        return new Date("2026-12-01T00:00:00.000Z");
    }
}

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRouteFiles: { route: string; file: string }[] = [
        { route: "/", file: "app/page.tsx" },
        { route: "/about/", file: "app/about/page.tsx" },
        { route: "/solutions/", file: "app/solutions/page.tsx" },
        { route: "/why-airco/", file: "app/why-airco/page.tsx" },
        { route: "/contact/", file: "app/contact/page.tsx" },
    ];

    const staticRoutes = staticRouteFiles.map(({ route, file }) => ({
        url: `${BASE_URL}${route}`,
        lastModified: getFileLastModified(file),
    }));

    const productsLastMod = getFileLastModified("lib/data/products.ts");
    const productRoutes = products.map((p) => ({
        url: `${BASE_URL}/products/${p.slug}/`,
        lastModified: productsLastMod,
    }));

    const industriesLastMod = getFileLastModified("lib/data/industries.ts");
    const industryRoutes = industries.map((i) => ({
        url: `${BASE_URL}/industries/${i.slug}/`,
        lastModified: industriesLastMod,
    }));

    return [...staticRoutes, ...productRoutes, ...industryRoutes];
}
