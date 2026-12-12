import { SuspiciousUrlAnalyzerPage } from "@/components/tools/suspicious-url-analyzer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("suspicious-url-analyzer");

export default function Page() {
    return <SuspiciousUrlAnalyzerPage />;
}
