import { SwotAnalysisPage } from "@/components/tools/swot-analysis";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("swot-analysis");

export default function Page() {
    return <SwotAnalysisPage />;
}
