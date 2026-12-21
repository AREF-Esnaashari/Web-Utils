import { SitemapXmlGeneratorPage } from "@/components/tools/sitemap-xml-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sitemap-xml-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SitemapXmlGeneratorPage />}>
            <ToolHelp path="/sitemap-xml-generator" />
        </ToolPageShell>
    );
}
