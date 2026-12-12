"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/files";
import { cn } from "@/lib/utils";

export interface FileDropZoneProps {
    accept: string;
    label: string;
    description: string;
    chooseLabel?: string;
    icon?: React.ReactNode;
    warnBytes?: number;
    multiple?: boolean;
    className?: string;
    onFile: (file: File) => void;
    onFiles?: (files: File[]) => void;
}

export function FileDropZone({
    accept,
    label,
    description,
    chooseLabel = "Choose file",
    icon,
    warnBytes,
    multiple = false,
    className,
    onFile,
    onFiles,
}: FileDropZoneProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handle = (next: File) => {
        setFile(next);
        onFile(next);
        onFiles?.([next]);
    };

    const handleMany = (list: File[]) => {
        if (list.length === 0) return;
        if (!multiple) {
            handle(list[0]);
            return;
        }
        setFile(list[0]);
        onFile(list[0]);
        onFiles?.(list);
    };

    const oversized = file && warnBytes ? file.size >= warnBytes : false;

    return (
        <div className={cn("flex w-full max-w-md flex-col items-center gap-3", className)}>
            <div
                className={cn(
                    "flex w-full flex-col items-center gap-3 rounded-xl border-2 border-dashed p-10 text-center transition-colors",
                    isDragging ? "border-primary bg-primary/5" : "border-border"
                )}
                onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleMany(Array.from(e.dataTransfer.files ?? []));
                }}
                onClick={() => inputRef.current?.click()}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        inputRef.current?.click();
                    }
                }}
                role="button"
                tabIndex={0}
            >
                {icon ?? <Upload className="size-8 text-muted-foreground" />}
                <p className="text-sm font-semibold text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
                <Button size="sm" className="mt-1 gap-1.5" type="button">
                    <Upload className="size-3.5" /> {chooseLabel}
                </Button>
                <input
                    ref={inputRef}
                    type="file"
                    accept={accept}
                    multiple={multiple}
                    className="hidden"
                    onChange={(e) => {
                        handleMany(Array.from(e.target.files ?? []));
                    }}
                />
            </div>
            {file && (
                <p className={cn("text-[11px] text-muted-foreground", oversized && "text-amber-600 dark:text-amber-400")}>
                    {file.name} · {file.type || "unknown type"} · {formatBytes(file.size)}
                    {oversized ? " — large files may run slowly or run out of memory in this tab." : ""}
                </p>
            )}
        </div>
    );
}
