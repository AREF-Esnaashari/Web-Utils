import { EmbossEffectPage } from "@/components/tools/emboss-effect";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("emboss-effect");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EmbossEffectPage />}>
            <ToolHelp path="/emboss-effect" />
        </ToolPageShell>
    );
}
