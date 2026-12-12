import { CspGeneratorPage } from "@/components/tools/csp-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csp-generator");

export default function Page() {
    return <CspGeneratorPage />;
}
