import { EncryptTextPage } from "@/components/tools/encrypt-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypt-text");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EncryptTextPage />}>
            <ToolHelp path="/encrypt-text" />
        </ToolPageShell>
    );
}
