import { GuitarTunerPage } from "@/components/tools/guitar-tuner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("guitar-tuner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GuitarTunerPage />}>
            <ToolHelp path="/guitar-tuner" />
        </ToolPageShell>
    );
}
