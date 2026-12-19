"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { sitemapXmlGenerator } from "@/lib/tools/text";

export function SitemapXmlGeneratorPage() {
    return (
        <TextTool
            name="Sitemap XML Generator"
            description="Sitemap XML Generator builds social or marketing text on this device."
            transform={(text, fields) => sitemapXmlGenerator(text, fields)}
        />
    );
}
