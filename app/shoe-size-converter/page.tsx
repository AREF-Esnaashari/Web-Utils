import { ShoeSizeConverterPage } from "@/components/tools/shoe-size-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("shoe-size-converter");

export default function Page() {
    return <ShoeSizeConverterPage />;
}
