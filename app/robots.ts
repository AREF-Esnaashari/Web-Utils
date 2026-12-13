import { MetadataRoute } from "next";
import { catalogStaticSlugs } from "@/lib/catalog";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: [
                "/settings",
                "/documentation",
                "/ide",
                ...catalogStaticSlugs().map((slug) => `/${slug}`),
            ],
        },
        sitemap: "https://webutils.site/sitemap.xml",
    };
}
