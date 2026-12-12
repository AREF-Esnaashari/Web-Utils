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
import { LOCALES } from '@/lib/i18n';

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const hasMounted = useHasMounted();
    const [fontSize, setFontSize] = useLocalStorage('editorFontSize', 14);
    const [tabSize, setTabSize] = useLocalStorage('editorTabSize', 4);
    const [timeZone, setTimeZone] = useLocalStorage('timeZone', 'UTC');
    const [timeFormat, setTimeFormat] = useLocalStorage('timeFormat', 'seconds');
    const [clockFormat, setClockFormat] = useLocalStorage('clockFormat', '12h');
    const { locale, setLocale, t } = useI18n();

    return (
        <div className="h-full overflow-auto bg-background custom-scrollbar w-full flex flex-col">
            <div className="max-w-4xl mx-auto space-y-8 flex-1 w-full p-6">
                {/* Header */}
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                        <Settings className="size-8 text-primary" />
                        Settings
                    </h1>
                    <p className="text-muted-foreground">
                        Manage your preferences, workspace configuration, and themes.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Appearance */}
                    <Card className="border-border/50 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">Appearance</CardTitle>
                            <CardDescription>Customize the look and feel of Web Utils.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-2">
                                <Button
                                    variant={hasMounted && theme === 'light' ? 'default' : 'outline'}
                                    className="flex-1 gap-2 transition-all"
                                    onClick={() => setTheme('light')}
                                >
                                    <Sun className="size-4" /> Light
                                </Button>
                                <Button
                                    variant={hasMounted && theme === 'dark' ? 'default' : 'outline'}
                                    className="flex-1 gap-2 transition-all"
                                    onClick={() => setTheme('dark')}
                                >
                                    <Moon className="size-4" /> Dark
                                </Button>
                                <Button
                                    variant={hasMounted && theme === 'system' ? 'default' : 'outline'}
                                    className="flex-1 gap-2 transition-all"
                                    onClick={() => setTheme('system')}
                                >
                                    <Monitor className="size-4" /> System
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
                            {LOCALES.map((option) => (
                                <Button
                                    key={option.id}
                                    type="button"
                                    variant={locale === option.id ? "secondary" : "outline"}
                                    className="justify-between"
                                    onClick={() => setLocale(option.id)}
                                >
                                    <span>{option.label}</span>
                                    {locale === option.id ? <Check className="size-4" /> : null}
                                </Button>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Editor Preferences */}
                    <Card className="border-border/50 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">Editor Configuration</CardTitle>
                            <CardDescription>Default settings for Monaco Editor workspaces.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium flex items-center gap-2">
                                    <Type className="size-4 text-muted-foreground" /> Default Font Size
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
                                    <Code className="size-4 text-muted-foreground" /> Tab Size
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
                                Time & Date Configuration
                            </CardTitle>
                            <CardDescription>Default preferences for epoch conversion and time display.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex flex-col gap-8">
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <Globe className="size-4 text-muted-foreground" /> Default Time Zone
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
                                            Local Time
                                        </Button>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">Sets the primary display format for human-readable dates.</p>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <Timer className="size-4 text-muted-foreground" /> Default Epoch Format
                                    </label>
                                    <div className="flex gap-2 p-1 bg-muted/30 rounded-lg w-fit">
                                        <Button 
                                            variant={timeFormat === 'seconds' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setTimeFormat('seconds')}
                                        >
                                            Seconds (10 digits)
                                        </Button>
                                        <Button 
                                            variant={timeFormat === 'millis' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setTimeFormat('millis')}
                                        >
                                            Millis (13 digits)
                                        </Button>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">Default precision when using &quot;Now&quot; or generating timestamps.</p>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <Clock className="size-4 text-muted-foreground" /> Clock Format
                                    </label>
                                    <div className="flex gap-2 p-1 bg-muted/30 rounded-lg w-fit">
                                        <Button 
                                            variant={clockFormat === '12h' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setClockFormat('12h')}
                                        >
                                            12-Hour
                                        </Button>
                                        <Button 
                                            variant={clockFormat === '24h' ? 'secondary' : 'ghost'} 
                                            size="sm" 
                                            className="h-8 text-xs font-bold"
                                            onClick={() => setClockFormat('24h')}
                                        >
                                            24-Hour
                                        </Button>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">Display format for local time.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 shadow-sm md:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-lg">Your data</CardTitle>
                            <CardDescription>
                                Export or import everything stored in this browser: favorites, language, theme, editor preferences, and tool workspace data. Nothing is uploaded.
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
                                    toast.success("Exported all local data.");
                                }}
                            >
                                <Download className="size-4" /> Export all data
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
                                                toast.success("Imported local data.");
                                                window.location.reload();
                                            } catch {
                                                toast.error("That file is not a valid Web Utils backup.");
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
                                    <Upload className="size-4" /> Import all data
                                </Button>
                            </div>

                            <Button
                                variant="destructive"
                                className="gap-2"
                                onClick={() => {
                                    if (confirm("Clear all Web Utils data stored in this browser? The page will reload.")) {
                                        localStorage.clear();
                                        window.location.reload();
                                    }
                                }}
                            >
                                <Settings className="size-4" /> Reset all data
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
