"use client";

import React, { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { MonacoEditor as Editor, type OnMount } from '@/components/shared/lazy-monaco';
import { useTheme } from 'next-themes';
import { Braces, Copy as CopyIcon, Download, FileEdit, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { PreviewPane } from '@/components/view/preview-pane';
import { ContainerProps } from '@/lib/formats';
import yaml from 'js-yaml';
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "@/components/ui/resizable";
import { readEditorFormat, readSessionContent, useEditor, writeEditorFormat } from '@/lib/hooks/use-editor';
import { useLocalStorage } from '@/lib/hooks/use-local-storage';
import { useIsMobile } from '@/lib/hooks/use-mobile';
import { formatFromFileName, getLanguage } from '@/lib/formats';
import { formatSql, formatWithPrettier } from '@/lib/format-code';
import { formatXml, findXmlError } from '@/lib/xml';
import { toast } from 'sonner';

export function WorkspaceContainer({ initialContent, initialFormat, showPreview = true }: ContainerProps) {
    const { resolvedTheme } = useTheme();
    // Side-by-side panes leave each about 180px wide on a phone; stack them instead.
    const isMobile = useIsMobile();
    const { content, setContent, format, setFormat, isSaved, setIsSaved } = useEditor({
        initialContent,
        initialFormat,
    });

    // Shell State
    const [, setTerminalOutput] = useState<string[]>([
        'system: workspace activated',
        'system: terminal ready'
    ]);

    // UI State
    const [fileName, setFileName] = useState(`index.${getLanguage(initialFormat)}`);

    // Reopen in the format last used here, or the one a viewer handed over
    // with "Open in Editor", together with that format's draft (issue #37).
    // useEditor has already restored the default format's draft by now.
    React.useEffect(() => {
        const savedFormat = readEditorFormat();
        if (!savedFormat || savedFormat === format) return;
        const savedContent = readSessionContent(savedFormat);
        setFormat(savedFormat);
        if (savedContent !== null) setContent(savedContent);
        setFileName(`index.${getLanguage(savedFormat)}`);
        setIsSaved(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only restore
    }, []);

    
    // Editor settings: no settings menu any more, but values already saved in
    // localStorage still apply.
    const [prefFontSize] = useLocalStorage('editorFontSize', 14);
    const [prefTabSize] = useLocalStorage('editorTabSize', 4);
    const [prefWordWrap] = useLocalStorage('editorWordWrap', 'on');
    const wordWrap: "on" | "off" = prefWordWrap === 'off' ? 'off' : 'on';

    const [showEditor, setShowEditor] = useState(true);
    const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
    const editorRef = useRef<Parameters<OnMount>[0] | null>(null);

    // Preview Settings
    const [useBootstrap] = useState(true);
    const [useTailwind] = useState(true);

    const handleEditorDidMount: OnMount = (editor) => {
        editorRef.current = editor;
        editor.onDidChangeCursorPosition((e) => {
            setCursorPos({
                line: e.position.lineNumber,
                col: e.position.column
            });
        });
    };

    // No language dropdown: the file name's extension picks the language.
    const handleFileNameChange = (name: string) => {
        setFileName(name);
        const fromName = formatFromFileName(name);
        if (fromName && fromName !== format) {
            setFormat(fromName);
            writeEditorFormat(fromName);
        }
    };

    const handleSave = () => {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setIsSaved?.(true);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(content).then(
            () => toast.success('Copied code to clipboard'),
            () => toast.error("Couldn't copy: the browser blocked clipboard access.")
        );
    };

    const handleAutoFormat = async () => {
        try {
            if (format === 'json') {
                const parsed = JSON.parse(content);
                setContent(JSON.stringify(parsed, null, 2));
            } else if (format === 'yaml') {
                const parsed = yaml.load(content);
                setContent(yaml.dump(parsed));
            } else if (format === 'xml' || format === 'svg' || format === 'android-xml') {
                const xmlError = findXmlError(content);
                if (xmlError) throw new Error(xmlError);
                setContent(formatXml(content));
            } else if (format === 'sql') {
                setContent(await formatSql(content));
            } else {
                const parserMap: Record<string, string> = {
                    'html': 'html',
                    'css': 'css',
                    'javascript': 'babel',
                    'typescript': 'babel-ts',
                    'react': 'babel-ts',
                    'markdown': 'markdown',
                };
                const parser = parserMap[format];
                if (parser) {
                    setContent(await formatWithPrettier(content, parser));
                }
            }
            setIsSaved(true);
            setTerminalOutput(prev => [...prev, 'system: code formatted successfully']);
        } catch (e) {
            const message = e instanceof Error ? e.message : 'unknown';
            toast.error("Couldn't format this file", { description: message });
            setTerminalOutput(prev => [...prev, `error: format failed - ${message}`]);
        }
    };

    return (
        <div className="flex flex-col w-full h-full bg-background">
            <div className="flex items-center justify-between gap-3 px-3 h-11 border-b">
                <label className="flex min-w-0 flex-1 items-center gap-2">
                    <FileEdit className="size-4 shrink-0 text-muted-foreground" />
                    <input
                        type="text"
                        aria-label="File name (its extension sets the language)"
                        title="The file extension sets the language, e.g. query.sql or script.py"
                        value={fileName}
                        onChange={(e) => handleFileNameChange(e.target.value)}
                        className="min-w-0 flex-1 bg-transparent text-sm font-medium text-foreground outline-none"
                        spellCheck={false}
                    />
                    {!isSaved && <span className="size-1.5 shrink-0 rounded-full bg-amber-500" title="Unsaved changes" />}
                </label>

                {/* Minimal bar: Format, Copy, Download (and the editor toggle when there is a preview). */}
                <div className="flex items-center gap-0.5">
                    {showPreview && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-md text-muted-foreground hover:text-foreground"
                            onClick={() => setShowEditor(!showEditor)}
                            title={showEditor ? "Hide editor" : "Show editor"}
                            aria-label={showEditor ? "Hide editor" : "Show editor"}
                        >
                            {showEditor ? <PanelLeftClose className="size-4" /> : <PanelLeftOpen className="size-4" />}
                        </Button>
                    )}
                    <Button variant="ghost" size="icon" onClick={handleAutoFormat} className="size-8 rounded-md text-muted-foreground hover:text-foreground" title="Format" aria-label="Format">
                        <Braces className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleCopy} className="size-8 rounded-md text-muted-foreground hover:text-foreground" title="Copy" aria-label="Copy">
                        <CopyIcon className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleSave} className="size-8 rounded-md text-muted-foreground hover:text-foreground" title="Download" aria-label="Download">
                        <Download className="size-4" />
                    </Button>
                </div>
            </div>

            {/* Main Split Canvas */}
            <div className="flex-1 flex min-w-0 overflow-hidden">
                <ResizablePanelGroup direction={isMobile ? "vertical" : "horizontal"} className="min-w-0">
                    {showEditor && (
                        <>
                            <ResizablePanel defaultSize={showPreview ? 50 : 100} minSize={20} className="min-w-0">
                                <div className="flex flex-col h-full min-w-0 border-b md:border-b-0 md:border-r">
                                    <div className="flex-1 relative overflow-hidden">
                                        <Editor
                                            height="100%"
                                            language={getLanguage(format)}
                                            value={content}
                                            onChange={(value) => setContent(value || "")}
                                            onMount={handleEditorDidMount}
                                            theme={resolvedTheme === 'dark' ? 'vs-dark' : 'light'}
                                            options={{
                                                minimap: { enabled: false },
                                                fontSize: prefFontSize,
                                                tabSize: prefTabSize,
                                                wordWrap: wordWrap,
                                                automaticLayout: true,
                                                padding: { top: 16 },
                                                lineNumbersMinChars: 3,
                                                scrollBeyondLastLine: false,
                                            }}
                                        />
                                        {/* Subtle Editor Footer */}
                                        <div className="absolute bottom-0 right-4 h-6 flex items-center gap-4 text-[10px] font-bold text-muted-foreground/40 uppercase z-10 pointer-events-none">
                                            <span>Line {cursorPos.line}, Col {cursorPos.col}</span>
                                            <span>{content.length} characters</span>
                                        </div>
                                    </div>
                                </div>
                            </ResizablePanel>
                            {showPreview && <ResizableHandle withHandle />}
                        </>
                    )}

                    {showPreview && (
                    <ResizablePanel defaultSize={showEditor ? 50 : 100} className="min-w-0">
                        <div className="flex flex-col h-full min-w-0 bg-background border-l">
                            <div className="flex-1 relative overflow-hidden">
                                <PreviewPane
                                    format={format}
                                    content={content}
                                    setContent={setContent}
                                    useBootstrap={useBootstrap}
                                    useTailwind={useTailwind}
                                />
                            </div>
                        </div>
                    </ResizablePanel>
                    )}
                </ResizablePanelGroup>
            </div>
        </div>
    );
}
