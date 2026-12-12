import { TimestampConverterPage } from "@/components/tools/timestamp-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("timestamp-converter");

export default function Page() {
    return <TimestampConverterPage />;
}
