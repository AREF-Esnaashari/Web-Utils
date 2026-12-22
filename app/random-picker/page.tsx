import { RandomPickerPage } from "@/components/tools/random-picker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-picker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RandomPickerPage />}>
            <ToolHelp path="/random-picker" />
        </ToolPageShell>
    );
}
