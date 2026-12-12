import { PxRemEmConverterPage } from "@/components/tools/px-rem-em-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("px-rem-em-converter");

export default function Page() {
    return <PxRemEmConverterPage />;
}
