import { CsrGeneratorPage } from "@/components/tools/csr-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csr-generator");

export default function Page() {
    return <CsrGeneratorPage />;
}
