import { ZipBrowserPage } from "@/components/tools/zip-browser";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("zip-browser");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ZipBrowserPage />}>
            <ToolHelp path="/zip-browser" />
        </ToolPageShell>
    );
}
