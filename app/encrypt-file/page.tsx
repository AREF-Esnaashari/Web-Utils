import { EncryptFilePage } from "@/components/tools/encrypt-file";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypt-file");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EncryptFilePage />}>
            <ToolHelp path="/encrypt-file" />
        </ToolPageShell>
    );
}
