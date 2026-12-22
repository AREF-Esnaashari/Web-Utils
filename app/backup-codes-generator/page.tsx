import { BackupCodesGeneratorPage } from "@/components/tools/backup-codes-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("backup-codes-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BackupCodesGeneratorPage />}>
            <ToolHelp path="/backup-codes-generator" />
        </ToolPageShell>
    );
}
