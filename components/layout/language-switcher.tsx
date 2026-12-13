"use client";

import { useMemo, useState } from "react";
import { Check, Globe, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { filterLocales } from "@/lib/i18n";
import { useI18n } from "@/components/layout/locale-provider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
    const { locale, setLocale, t } = useI18n();
    const [query, setQuery] = useState("");
    const options = useMemo(() => filterLocales(query), [query]);

    return (
        <DropdownMenu
            onOpenChange={(open) => {
                if (!open) setQuery("");
            }}
        >
            <DropdownMenuTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className={cn("shrink-0 text-muted-foreground hover:text-foreground", className)}
                    title={t("nav.language")}
                    aria-label={t("nav.language")}
                >
                    <Globe className="size-[18px]" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="z-[80] min-w-56 overflow-hidden p-0">
                <div
                    className="sticky top-0 z-10 border-b bg-popover p-2"
                    onPointerDown={(event) => event.preventDefault()}
                    onKeyDown={(event) => event.stopPropagation()}
                >
                    <div className="relative">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder={t("nav.languageSearch")}
                            aria-label={t("nav.languageSearch")}
                            className="h-8 pl-8 text-sm"
                            autoFocus
                        />
                    </div>
                </div>
                <div className="max-h-64 overflow-y-auto p-1">
                    {options.length === 0 ? (
                        <p className="px-2 py-6 text-center text-xs text-muted-foreground">{t("command.empty")}</p>
                    ) : (
                        options.map((option) => (
                            <DropdownMenuItem
                                key={option.id}
                                onSelect={() => setLocale(option.id)}
                                className="flex items-center justify-between gap-3"
                            >
                                <span className="min-w-0 truncate">{option.label}</span>
                                <span className="flex shrink-0 items-center gap-2">
                                    <span className="font-mono text-[11px] uppercase text-muted-foreground">
                                        {option.id}
                                    </span>
                                    {locale === option.id ? <Check className="size-4" /> : <span className="size-4" />}
                                </span>
                            </DropdownMenuItem>
                        ))
                    )}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
