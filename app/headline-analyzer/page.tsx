import { HeadlineAnalyzerPage } from "@/components/tools/headline-analyzer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("headline-analyzer");

export default function Page() {
    return <HeadlineAnalyzerPage />;
}
