import { HearingTestPage } from "@/components/tools/hearing-test";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hearing-test");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HearingTestPage />}>
            <ToolHelp path="/hearing-test" />
        </ToolPageShell>
    );
}
