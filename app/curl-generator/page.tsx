import { CurlGeneratorPage } from "@/components/tools/curl-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("curl-generator");

export default function Page() {
    return <CurlGeneratorPage />;
}
