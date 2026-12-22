import { MemeGeneratorPage } from "@/components/tools/meme-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("meme-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MemeGeneratorPage />}>
            <ToolHelp path="/meme-generator" />
        </ToolPageShell>
    );
}
