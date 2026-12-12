import { SplitPdfSpreadsPage } from "@/components/tools/split-pdf-spreads";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-pdf-spreads");

export default function Page() {
    return <SplitPdfSpreadsPage />;
}
