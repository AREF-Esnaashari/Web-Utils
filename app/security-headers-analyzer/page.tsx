import { SecurityHeadersAnalyzerPage } from "@/components/tools/security-headers-analyzer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("security-headers-analyzer");

export default function Page() {
    return <SecurityHeadersAnalyzerPage />;
}
