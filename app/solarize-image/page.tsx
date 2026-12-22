import { SolarizeImagePage } from "@/components/tools/solarize-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("solarize-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SolarizeImagePage />}>
            <ToolHelp path="/solarize-image" />
        </ToolPageShell>
    );
}
