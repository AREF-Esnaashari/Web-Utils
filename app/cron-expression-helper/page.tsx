import { CronExpressionHelperPage } from "@/components/tools/cron-expression-helper";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cron-expression-helper");

export default function Page() {
    return <CronExpressionHelperPage />;
}
