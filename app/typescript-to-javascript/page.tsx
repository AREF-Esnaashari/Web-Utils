import { TypescriptToJavascriptPage } from "@/components/tools/typescript-to-javascript";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("typescript-to-javascript");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TypescriptToJavascriptPage />}>
            <ToolHelp path="/typescript-to-javascript" />
        </ToolPageShell>
    );
}
