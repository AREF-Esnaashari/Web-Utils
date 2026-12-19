"use client";

import React from "react";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";
import { GithubLinks } from "@/components/layout/github-links";
import { useI18n } from "@/components/layout/locale-provider";

const FOOTER_LINKS = [
    { href: "/docs", key: "footer.docs" },
    { href: "/faq", key: "footer.faq" },
    { href: "/about", key: "footer.about" },
    { href: "/contact", key: "footer.contact" },
    { href: "/privacy", key: "footer.privacy" },
    { href: "/terms", key: "footer.terms" },
] as const;

export default function Footer() {
    const year = new Date().getFullYear();
    const { t, hrefFor } = useI18n();

    return (
        <footer className="w-full border-t bg-background">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6">
                <p className="text-sm text-muted-foreground">
                    &copy; {year > 2026 ? `2026 – ${year}` : "2026"} Web Utils
                </p>
                <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    {FOOTER_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={hrefFor(link.href)}
                            className="transition-colors hover:text-foreground"
                        >
                            {t(link.key)}
                        </Link>
                    ))}
                    <GithubLinks variant="footer" />
                    <CookieSettingsButton className="transition-colors hover:text-foreground" />
                </nav>
            </div>
        </footer>
    );
}
