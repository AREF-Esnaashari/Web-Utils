import { ExtractOddEvenPagesPage } from "@/components/tools/extract-odd-even-pages";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-odd-even-pages");

export default function Page() {
    return <ExtractOddEvenPagesPage />;
}
