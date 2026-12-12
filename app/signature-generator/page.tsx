import { SignatureGeneratorPage } from "@/components/tools/signature-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("signature-generator");

export default function Page() {
    return <SignatureGeneratorPage />;
}
