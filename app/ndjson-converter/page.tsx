import { NdjsonConverterPage } from "@/components/tools/ndjson-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ndjson-converter");

export default function Page() {
    return <NdjsonConverterPage />;
}
