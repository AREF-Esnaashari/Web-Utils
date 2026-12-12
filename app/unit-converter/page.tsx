import { UnitConverterPage } from "@/components/tools/unit-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unit-converter");

export default function Page() {
    return <UnitConverterPage />;
}
