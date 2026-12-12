import { EmailHeaderAnalyzerPage } from "@/components/tools/email-header-analyzer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("email-header-analyzer");

export default function Page() {
    return <EmailHeaderAnalyzerPage />;
}
