import { CurlConverterPage } from "@/components/tools/curl-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("curl-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CurlConverterPage />}>
            <ToolHelp path="/curl-converter" />
        </ToolPageShell>
    );
}
