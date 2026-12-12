"use client";

import { Check, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALES } from "@/lib/i18n";
import { useI18n } from "@/components/layout/locale-provider";

export function LanguageSwitcher() {
    const { locale, setLocale, t } = useI18n();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8 text-muted-foreground hover:text-foreground"
                    title={t("nav.language")}
                    aria-label={t("nav.language")}
                >
                    <Globe className="size-[18px]" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="max-h-80 min-w-44 overflow-y-auto">
                {LOCALES.map((option) => (
                    <DropdownMenuItem
                        key={option.id}
                        onClick={() => setLocale(option.id)}
                        className="flex items-center justify-between gap-3"
                    >
                        <span>{option.label}</span>
                        {locale === option.id ? <Check className="size-4" /> : null}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
