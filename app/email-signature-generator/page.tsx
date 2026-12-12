import { EmailSignatureGeneratorPage } from "@/components/tools/email-signature-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("email-signature-generator");

export default function Page() {
    return <EmailSignatureGeneratorPage />;
}
