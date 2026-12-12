import { CurlConverterPage } from "@/components/tools/curl-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("curl-converter");

export default function Page() {
    return <CurlConverterPage />;
}
