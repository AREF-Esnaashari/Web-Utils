import { WordCloudGeneratorPage } from "@/components/tools/word-cloud-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("word-cloud-generator");

export default function Page() {
    return <WordCloudGeneratorPage />;
}
