"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings, Moon, Sun, Monitor, Type, Code, Clock, Globe, Timer, Check, Download, Upload } from 'lucide-react';
import { toast } from "sonner";
import { applyLocalStorage, collectLocalStorage, exportLocalDataFilename } from "@/lib/user-data";
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import Footer from "@/components/common/Footer";

import { useLocalStorage } from '@/lib/hooks/use-local-storage';
import { useHasMounted } from '@/lib/hooks/use-has-mounted';
import { useI18n } from '@/components/layout/locale-provider';
import { filterLocales } from '@/lib/i18n';

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const hasMounted = useHasMounted();
    const [fontSize, setFontSize] = useLocalStorage('editorFontSize', 14);
    const [tabSize, setTabSize] = useLocalStorage('editorTabSize', 4);
    const [timeZone, setTimeZone] = useLocalStorage('timeZone', 'UTC');
    const [timeFormat, setTimeFormat] = useLocalStorage('timeFormat', 'seconds');
    const [clockFormat, setClockFormat] = useLocalStorage('clockFormat', '12h');
    const { locale, setLocale, t } = useI18n();
    const [languageQuery, setLanguageQuery] = React.useState("");
    const languageOptions = React.useMemo(() => filterLocales(languageQuery), [languageQuery]);

    return (
        <div className="h-full overflow-auto bg-background custom-scrollbar w-full flex flex-col">
            <div className="max-w-4xl mx-auto space-y-8 flex-1 w-full p-6">
                {/* Header */}
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                        <Settings className="size-8 text-primary" />
                        {t("settings.title")}
                    </h1>
                    <p className="text-muted-foreground">
                        {t("settings.description")}
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Appearance */}
                    <Card className="border-border/50 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">{t("settings.appearance")}</CardTitle>
                            <CardDescription>{t("settings.appearanceDescription")}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-2">
                                <Button
                                    variant={hasMounted && theme === 'light' ? 'default' : 'outline'}
                                    className="flex-1 gap-2 transition-all"
                                    onClick={() => setTheme('light')}
                                >
                                    <Sun className="size-4" /> {t("settings.light")}
                                </Button>
                                <Button
                                    variant={hasMounted && theme === 'dark' ? 'default' : 'outline'}
                                    className="flex-1 gap-2 transition-all"
                                    onClick={() => setTheme('dark')}
                                >
                                    <Moon className="size-4" /> {t("settings.dark")}
                                </Button>
                                <Button
                                    variant={hasMounted && theme === 'system' ? 'default' : 'outline'}
                                    className="flex-1 gap-2 transition-all"
                                    onClick={() => setTheme('system')}
                                >
                                    <Monitor className="size-4" /> {t("settings.system")}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">{t("settings.languageTitle")}</CardTitle>
                            <CardDescription>{t("settings.languageDescription")}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                            <Input
                                value={languageQuery}
                                onChange={(event) => setLanguageQuery(event.target.value)}
                                placeholder={t("nav.languageSearch")}
                                aria-label={t("nav.languageSearch")}
                            />
                            <div className="flex max-h-80 flex-col gap-2 overflow-y-auto pr-1 custom-scrollbar">
                                {languageOptions.length === 0 ? (
                                    <p className="py-6 text-center text-sm text-muted-foreground">{t("command.empty")}</p>
                                ) : (
                                    languageOptions.map((option) => (
                                        <Button
                                            key={option.id}
                                            type="button"
                                            variant={locale === option.id ? "secondary" : "outline"}
                                            className="justify-between"
                                            onClick={() => setLocale(option.id)}
                                        >
                                            <span className="truncate">{option.label}</span>
                                            <span className="flex shrink-0 items-center gap-2">
                                                <span className="font-mono text-xs uppercase text-muted-foreground">
                                                    {option.id}
                                                </span>
                                                {locale === option.id ? <Check className="size-4" /> : null}
                                            </span>
                                        </Button>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Editor Preferences */}
                    <Card className="border-border/50 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">{t("settings.editor")}</CardTitle>
                            <CardDescription>{t("settings.editorDescription")}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium flex items-center gap-2">
                                    <Type className="size-4 text-muted-foreground" /> {t("settings.fontSize")}
                                </label>
                                <Input 
                                    type="number" 
                                    value={fontSize} 
                                    onChange={(e) => setFontSize(Number(e.target.value))}
                                    className="w-full bg-muted/50 border-transparent focus-visible:ring-ring" 
                                />
                            </div>
                            <Separator className="bg-border/50" />
                            <div className="space-y-2">
                                <label className="text-sm font-medium flex items-center gap-2">
                                    <Code className="size-4 text-muted-foreground" /> {t("settings.tabSize")}
                                </label>
                                <Input 
                                    type="number" 
                                    value={tabSize} 
                                    onChange={(e) => setTabSize(Number(e.target.value))}
                                    className="w-full bg-muted/50 border-transparent focus-visible:ring-ring" 
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Time & Date Preferences */}
                    <Card className="border-border/50 shadow-sm md:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Clock className="size-5 text-primary" />
                                {t("settings.time")}
                            </CardTitle>
                            <CardDescription>{t("settings.timeDescription")}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex flex-col gap-8">
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <Globe className="size-4 text-muted-foreground" /> {t("settings.timeZone")}
                                    </label>
                                    <div className="flex gap-2 p-1 bg-muted/30 rounded-lg w-fit">
                                        <Button 
                                            variant={timeZone === 'UTC' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setTimeZone('UTC')}
                                        >
                                            UTC / GMT
                                        </Button>
                                        <Button 
                                            variant={timeZone === 'Local' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setTimeZone('Local')}
                                        >
                                            {t("settings.localTime")}
                                        </Button>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">Sets the primary display format for human-readable dates.</p>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <Timer className="size-4 text-muted-foreground" /> {t("settings.epochFormat")}
                                    </label>
                                    <div className="flex gap-2 p-1 bg-muted/30 rounded-lg w-fit">
                                        <Button 
                                            variant={timeFormat === 'seconds' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setTimeFormat('seconds')}
                                        >
                                            {t("settings.seconds")}
                                        </Button>
                                        <Button 
                                            variant={timeFormat === 'millis' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setTimeFormat('millis')}
                                        >
                                            {t("settings.millis")}
                                        </Button>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">Default precision when using &quot;Now&quot; or generating timestamps.</p>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <Clock className="size-4 text-muted-foreground" /> {t("settings.clockFormat")}
                                    </label>
                                    <div className="flex gap-2 p-1 bg-muted/30 rounded-lg w-fit">
                                        <Button 
                                            variant={clockFormat === '12h' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setClockFormat('12h')}
                                        >
                                            {t("settings.hour12")}
                                        </Button>
                                        <Button 
                                            variant={clockFormat === '24h' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setClockFormat('24h')}
                                        >
                                            {t("settings.hour24")}
                                        </Button>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">Display format for local time.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 shadow-sm md:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-lg">{t("settings.data")}</CardTitle>
                            <CardDescription>
                                {t("settings.dataDescription")}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-wrap gap-4">
                            <Button
                                variant="secondary"
                                className="gap-2"
                                onClick={() => {
                                    const data = collectLocalStorage(localStorage);
                                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement("a");
                                    a.href = url;
                                    a.download = exportLocalDataFilename();
                                    a.click();
                                    URL.revokeObjectURL(url);
                                    toast.success(t("settings.exported"));
                                }}
                            >
                                <Download className="size-4" /> {t("settings.export")}
                            </Button>

                            <div className="relative">
                                <Input
                                    type="file"
                                    accept=".json,application/json"
                                    className="hidden"
                                    id="import-settings"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        e.target.value = "";
                                        if (!file) return;
                                        const reader = new FileReader();
                                        reader.onload = (event) => {
                                            try {
                                                const data = JSON.parse(String(event.target?.result ?? ""));
                                                applyLocalStorage(localStorage, data);
                                                toast.success(t("settings.imported"));
                                                window.location.reload();
                                            } catch {
                                                toast.error(t("settings.importError"));
                                            }
                                        };
                                        reader.readAsText(file);
                                    }}
                                />
                                <Button
                                    variant="outline"
                                    className="gap-2"
                                    onClick={() => document.getElementById("import-settings")?.click()}
                                >
                                    <Upload className="size-4" /> {t("settings.import")}
                                </Button>
                            </div>

                            <Button
                                variant="destructive"
                                className="gap-2"
                                onClick={() => {
                                    if (confirm(t("settings.resetConfirm"))) {
                                        localStorage.clear();
                                        window.location.reload();
                                    }
                                }}
                            >
                                <Settings className="size-4" /> {t("settings.reset")}
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
            <div className="mt-auto">
                <Footer />
            </div>
        </div>
    );
}
