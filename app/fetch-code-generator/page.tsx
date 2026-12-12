import { FetchCodeGeneratorPage } from "@/components/tools/fetch-code-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fetch-code-generator");

export default function Page() {
    return <FetchCodeGeneratorPage />;
}
