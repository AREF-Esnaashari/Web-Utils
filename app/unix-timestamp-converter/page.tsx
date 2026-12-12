import { UnixTimestampConverterPage } from "@/components/tools/unix-timestamp-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unix-timestamp-converter");

export default function Page() {
    return <UnixTimestampConverterPage />;
}
