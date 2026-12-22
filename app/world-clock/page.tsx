import { WorldClockPage } from "@/components/tools/world-clock";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("world-clock");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WorldClockPage />}>
            <ToolHelp path="/world-clock" />
        </ToolPageShell>
    );
}
