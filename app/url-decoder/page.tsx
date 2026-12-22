import { UrlDecoderPage } from "@/components/tools/url-decoder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("url-decoder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UrlDecoderPage />}>
            <ToolHelp path="/url-decoder" />
        </ToolPageShell>
    );
}
