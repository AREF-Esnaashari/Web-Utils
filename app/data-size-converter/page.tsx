import { DataSizeConverterPage } from "@/components/tools/data-size-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("data-size-converter");

export default function Page() {
    return <DataSizeConverterPage />;
}
