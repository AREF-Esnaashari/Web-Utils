import { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import {
    INDEXABLE_PATHS,
    INFO_ROUTES,
    TOOL_ROUTES,
    absoluteUrl,
    languageAlternatesAbsolute,
    pathForLocale,
} from "@/lib/locale-url";

export const dynamic = "force-static";

function priorityFor(path: string): number {
    if (path === "/") return 1;
    if ((TOOL_ROUTES as readonly string[]).includes(path)) return 0.8;
    if ((INFO_ROUTES as readonly string[]).includes(path)) return 0.4;
    return 0.5;
}

function changeFrequencyFor(path: string): "weekly" | "monthly" {
    return (INFO_ROUTES as readonly string[]).includes(path) ? "monthly" : "weekly";
}

export default function sitemap(): MetadataRoute.Sitemap {
    return INDEXABLE_PATHS.flatMap((path) =>
        LOCALES.map((locale) => ({
            url: absoluteUrl(pathForLocale(locale.id, path)),
            changeFrequency: changeFrequencyFor(path),
            priority: priorityFor(path),
            alternates: { languages: languageAlternatesAbsolute(path) },
        })),
    );
}
