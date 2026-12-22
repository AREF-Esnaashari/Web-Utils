"use client";

import { MessagesSquare, Star } from "lucide-react";
import { Github } from "@/components/ui/github-icon";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useI18n } from "@/components/layout/locale-provider";
import { cn } from "@/lib/utils";
import {
    GITHUB_DISCUSSIONS_URL,
    GITHUB_REPO_URL,
    GITHUB_STAR_URL,
} from "@/lib/constants/github";

const ITEMS = [
    { href: GITHUB_REPO_URL, key: "nav.github", icon: Github },
    { href: GITHUB_STAR_URL, key: "nav.star", icon: Star },
    { href: GITHUB_DISCUSSIONS_URL, key: "nav.discussions", icon: MessagesSquare },
] as const;

export function GithubLinks({
    className,
    variant = "navbar",
}: {
    className?: string;
    variant?: "navbar" | "immersive" | "footer" | "sidebar";
}) {
    const { t } = useI18n();

    if (variant === "footer") {
        return (
            <span className={cn("flex flex-wrap items-center gap-x-5 gap-y-2", className)}>
                {ITEMS.map((item) => (
                    <a
                        key={item.key}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                    >
                        <item.icon className="size-3.5" aria-hidden />
                        {t(item.key)}
                    </a>
                ))}
            </span>
        );
    }

    const wrapClass =
        variant === "immersive"
            ? "flex items-center gap-1 rounded-xl border bg-background/80 p-0.5 shadow-md backdrop-blur"
            : "flex items-center gap-1";

    return (
        <div className={cn(wrapClass, className)}>
            {ITEMS.map((item) => (
                <Tooltip key={item.key}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm" asChild>
                            <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t(item.key)}
                            >
                                <item.icon
                                    className={cn(
                                        "size-[18px]",
                                        item.key === "nav.star" && "fill-current",
                                    )}
                                />
                            </a>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">{t(item.key)}</TooltipContent>
                </Tooltip>
            ))}
        </div>
    );
}
