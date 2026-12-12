import { HttpHeadersReferencePage } from "@/components/tools/http-headers-reference";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("http-headers-reference");

export default function Page() {
    return <HttpHeadersReferencePage />;
}
