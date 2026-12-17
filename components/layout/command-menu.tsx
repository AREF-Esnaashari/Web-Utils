"use client";

import * as React from "react";
import { BookOpen, Search, Settings } from "lucide-react";
import { useRouter } from "next/navigation";

import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { LISTED_TOOLS, TOOL_CATEGORIES, type Tool, sortToolsByAccess } from "@/lib/constants/tools";
import { useI18n } from "@/components/layout/locale-provider";
import { useFavorites } from "@/lib/hooks/use-favorites";
import { toast } from "sonner";

export function CommandMenu() {
    const [open, setOpen] = React.useState(false);
    const [isMac, setIsMac] = React.useState(false);
    const router = useRouter();
    const { t, hrefFor, toolName, toolDescription, categoryLabel } = useI18n();
    const { favoriteTools } = useFavorites();

    React.useEffect(() => {
        setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
    }, []);

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((current) => !current);
            }
        };
        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const runCommand = React.useCallback((command: () => void) => {
        setOpen(false);
        command();
    }, []);

    return (
        <>
            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setOpen(true)}
                className="h-8 w-8 justify-center px-0 text-muted-foreground md:h-8 md:w-56 md:justify-start md:px-3"
            >
                <Search className="size-4" />
                <span className="hidden flex-1 text-start text-sm font-normal md:inline">
                    {t("nav.search")}
                </span>
                <Kbd className="ml-auto hidden md:inline-flex">
                    {isMac ? "⌘" : "Ctrl"}K
                </Kbd>
            </Button>
            <CommandDialog
                open={open}
                onOpenChange={setOpen}
                title={t("command.title")}
                description={t("command.description")}
            >
                <CommandInput placeholder={t("nav.search")} />
                <CommandList>
                    <CommandEmpty>{t("command.empty")}</CommandEmpty>
                    {open && favoriteTools.length > 0 ? (
                        <CommandGroup heading={t("nav.favorites")}>
                            {favoriteTools.map((tool: Tool) => (
                                <CommandItem
                                    key={`fav-${tool.id}`}
                                    value={`favorite ${toolName(tool)} ${tool.name} ${toolDescription(tool)}`}
                                    onSelect={() =>
                                        runCommand(() => {
                                            if (tool.status !== "Available") {
                                                toast.message(`${toolName(tool)} ${t("status.comingSoon")}`);
                                                return;
                                            }
                                            router.push(hrefFor(tool.href));
                                        })
                                    }
                                >
                                    <tool.icon className="size-4" />
                                    <span>{toolName(tool)}</span>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    ) : null}
                    {open
                        ? TOOL_CATEGORIES.map((category) => {
                        const tools = sortToolsByAccess(LISTED_TOOLS.filter((tool: Tool) => tool.category === category.id));
                        if (tools.length === 0) return null;
                        return (
                            <CommandGroup key={category.id} heading={categoryLabel(category.id)}>
                                {tools.map((tool: Tool) => (
                                    <CommandItem
                                        key={tool.id}
                                        value={`${toolName(tool)} ${tool.name} ${toolDescription(tool)}`}
                                        onSelect={() =>
                                            runCommand(() => {
                                                if (tool.status !== "Available") {
                                                    toast.message(`${toolName(tool)} ${t("status.comingSoon")}`);
                                                    return;
                                                }
                                                router.push(hrefFor(tool.href));
                                            })
                                        }
                                    >
                                        <tool.icon className="size-4" />
                                        <span>{toolName(tool)}</span>
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        );
                    })
                        : null}
                    <CommandSeparator />
                    <CommandGroup heading={t("command.pages")}>
                        <CommandItem onSelect={() => runCommand(() => router.push(hrefFor("/documentation")))}>
                            <BookOpen className="size-4" />
                            <span>{t("sidebar.docs")}</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => router.push(hrefFor("/settings")))}>
                            <Settings className="size-4" />
                            <span>{t("sidebar.settings")}</span>
                        </CommandItem>
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </>
    );
}
