import { ExtractNumbersPage } from "@/components/tools/extract-numbers";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-numbers");

export default function Page() {
    return <ExtractNumbersPage />;
}
