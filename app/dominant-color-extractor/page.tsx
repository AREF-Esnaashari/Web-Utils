import { DominantColorExtractorPage } from "@/components/tools/dominant-color-extractor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dominant-color-extractor");

export default function Page() {
    return <DominantColorExtractorPage />;
}
