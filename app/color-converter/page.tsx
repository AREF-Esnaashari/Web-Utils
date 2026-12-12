import { ColorConverterPage } from "@/components/tools/color-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-converter");

export default function Page() {
    return <ColorConverterPage />;
}
