import { SplitPdfBySizePage } from "@/components/tools/split-pdf-by-size";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-pdf-by-size");

export default function Page() {
    return <SplitPdfBySizePage />;
}
