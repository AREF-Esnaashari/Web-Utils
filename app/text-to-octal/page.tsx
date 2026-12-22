import { TextToOctalPage } from "@/components/tools/text-to-octal";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-octal");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextToOctalPage />}>
            <ToolHelp path="/text-to-octal" />
        </ToolPageShell>
    );
}
