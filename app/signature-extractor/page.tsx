import { SignatureExtractorPage } from "@/components/tools/signature-extractor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("signature-extractor");

export default function Page() {
    return <SignatureExtractorPage />;
}
