import { TextAnalyzerPage } from "@/components/tools/text-analyzer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-analyzer");

export default function Page() {
    return <TextAnalyzerPage />;
}
