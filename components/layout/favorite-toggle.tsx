"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useI18n } from "@/components/layout/locale-provider";
import { cn } from "@/lib/utils";

export function FavoriteToggle({
    isFavorite,
    onToggle,
    className,
    size = "navbar",
}: {
    isFavorite: boolean;
    onToggle: () => void;
    className?: string;
    size?: "navbar" | "card" | "sidebar";
}) {
    const { t } = useI18n();
    const label = isFavorite ? t("nav.unfavorite") : t("nav.favorite");

    if (size === "sidebar") {
        return (
            <button
                type="button"
                onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    onToggle();
                }}
                aria-label={label}
                aria-pressed={isFavorite}
                className={cn(
                    "flex size-5 items-center justify-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isFavorite && "text-foreground",
                    className,
                )}
            >
                <Heart className={cn("size-3.5", isFavorite && "fill-current")} />
            </button>
        );
    }

    const buttonSize = size === "card" ? "size-7" : undefined;
    const iconSize = size === "card" ? "size-3.5" : "size-[18px]";

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size={size === "card" ? "icon" : "icon-sm"}
                    className={cn(buttonSize, className)}
                    aria-label={label}
                    aria-pressed={isFavorite}
                    onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        onToggle();
                    }}
                >
                    <Heart className={cn(iconSize, isFavorite && "fill-current text-foreground")} />
                </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">{label}</TooltipContent>
        </Tooltip>
    );
}
