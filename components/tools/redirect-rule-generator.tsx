"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { redirectRules } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "format",
        "label": "Server",
        "kind": "select",
        "defaultValue": "nginx",
        "options": [
            {
                "value": "nginx",
                "label": "Nginx"
            },
            {
                "value": "apache",
                "label": "Apache (.htaccess)"
            },
            {
                "value": "netlify",
                "label": "Netlify _redirects"
            },
            {
                "value": "vercel",
                "label": "vercel.json"
            },
            {
                "value": "next",
                "label": "Next.js redirects()"
            },
            {
                "value": "cloudflare",
                "label": "Cloudflare bulk redirects"
            }
        ]
    },
    {
        "id": "code",
        "label": "Status",
        "kind": "select",
        "defaultValue": "301",
        "options": [
            {
                "value": "301",
                "label": "301 permanent"
            },
            {
                "value": "302",
                "label": "302 temporary"
            },
            {
                "value": "307",
                "label": "307 temporary"
            },
            {
                "value": "308",
                "label": "308 permanent"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: redirectRules(text, values) };
}

export function RedirectRuleGeneratorPage() {
    return (
        <LiveTextTool
            name="Redirect Rule Generator"
            description="Generate redirect rules for Nginx, Apache, Netlify, Vercel, Next.js and Cloudflare."
            options={OPTIONS}
            compute={compute}
            filename="redirect-rule-generator.txt"
        />
    );
}
