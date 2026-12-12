import { NumberBaseConverterPage } from "@/components/tools/number-base-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("number-base-converter");

export default function Page() {
    return <NumberBaseConverterPage />;
}
