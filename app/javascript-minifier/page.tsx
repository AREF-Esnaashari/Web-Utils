import { JavascriptMinifierPage } from "@/components/tools/javascript-minifier";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("javascript-minifier");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JavascriptMinifierPage />}>
            <ToolHelp path="/javascript-minifier" />
        </ToolPageShell>
    );
}
