import { AreaConverterPage } from "@/components/tools/area-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("area-converter");

export default function Page() {
    return <AreaConverterPage />;
}
