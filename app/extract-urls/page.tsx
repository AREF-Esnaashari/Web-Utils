import { ExtractUrlsPage } from "@/components/tools/extract-urls";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-urls");

export default function Page() {
    return <ExtractUrlsPage />;
}
