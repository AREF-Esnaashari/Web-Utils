import { cn } from "@/lib/utils";

/** The Web Utils mark: a hammer and wrench inside code brackets. Same artwork as public/logo.svg and app/icon.svg. */
export function Logo({ className, title }: { className?: string; title?: string }) {
    return (
        <svg
            viewBox="0 0 64 64"
            className={cn("size-8 shrink-0", className)}
            role={title ? "img" : undefined}
            aria-hidden={title ? undefined : true}
            aria-label={title}
        >
            <rect width="64" height="64" rx="14" fill="#171717" />
            <g fill="none" stroke="#a3a3a3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5">
                <path d="M18 21 8 32l10 11" />
                <path d="M46 21l10 11-10 11" />
            </g>
            <g strokeLinecap="round" transform="translate(32 33) scale(.86) translate(-32.5 -32)">
                <path d="M25 41 38.5 27.5" stroke="#d4d4d4" strokeWidth="4.5" />
                <circle cx="40" cy="25" r="6" fill="#d4d4d4" />
                <circle cx="42.6" cy="22.4" r="2.9" fill="#171717" />
                <path d="M40 41 28.5 29.5" stroke="#fafafa" strokeWidth="4.5" />
                <rect x="19" y="23" width="15" height="7.5" rx="1.8" fill="#fafafa" transform="rotate(-45 26.5 26.75)" />
            </g>
        </svg>
    );
}
