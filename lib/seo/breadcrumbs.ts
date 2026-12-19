import { TOOLS } from "@/lib/constants/tools";
import { localizedToolName, translate, type Locale } from "@/lib/i18n";
import { localeFromPathname, pathForLocale, stripLocalePrefix } from "@/lib/i18n/locale-url";

export interface BreadcrumbSegment {
    label: string;
    href: string;
}

// Format abbreviations that should stay fully uppercase in a breadcrumb label.
const ACRONYMS = new Set(["html", "xml", "csv", "svg", "sql", "json", "yaml"]);

function formatWord(word: string): string {
    return ACRONYMS.has(word.toLowerCase())
        ? word.toUpperCase()
        : word.charAt(0).toUpperCase() + word.slice(1);
}

function titleCaseSegment(segment: string): string {
    return segment.split("-").map(formatWord).join(" ");
}

// Builds the trail after "Home" for the current path — a tool's own page,
// one of its sub-options, a known
// informational page, or a best-effort label derived from the URL itself.
export function getBreadcrumbs(pathname: string, localeOverride?: Locale): BreadcrumbSegment[] {
    const locale = localeOverride ?? localeFromPathname(pathname) ?? "en";
    const canonical = stripLocalePrefix(pathname);
    const withLocale = (href: string) => pathForLocale(locale, href);

    if (canonical === "/") return [];

    const tool = TOOLS.find((t) => t.href === canonical);
    if (tool) return [{ label: localizedToolName(locale, tool.name), href: withLocale(tool.href) }];

    for (const t of TOOLS) {
        const sub = t.subOptions?.find((s) => s.href === canonical);
        if (sub) {
            return [
                { label: localizedToolName(locale, t.name), href: withLocale(t.href) },
                { label: titleCaseSegment(sub.name), href: withLocale(sub.href) },
            ];
        }
    }

    const staticKey: Record<string, string> = {
        "/about": "footer.about",
        "/contributors": "nav.contributors",
        "/faq": "footer.faq",
        "/contact": "footer.contact",
        "/privacy": "footer.privacy",
        "/terms": "footer.terms",
        "/documentation": "sidebar.docs",
        "/docs": "footer.docs",
        "/settings": "sidebar.settings",
    };
    if (staticKey[canonical]) {
        return [{ label: translate(locale, staticKey[canonical]), href: withLocale(canonical) }];
    }

    const segments = canonical.split("/").filter(Boolean);
    if (segments.length === 0) return [];
    return [{ label: titleCaseSegment(segments[segments.length - 1]), href: withLocale(canonical) }];
}
