import { TimeZoneConverterPage } from "@/components/tools/time-zone-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("time-zone-converter");

export default function Page() {
    return <TimeZoneConverterPage />;
}
