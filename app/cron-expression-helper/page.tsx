import { CronExpressionHelperPage } from "@/components/tools/cron-expression-helper";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cron-expression-helper");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CronExpressionHelperPage />}>
            <ToolHelp path="/cron-expression-helper" />
        </ToolPageShell>
    );
}
