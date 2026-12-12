import { ColorTemperatureConverterPage } from "@/components/tools/color-temperature-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-temperature-converter");

export default function Page() {
    return <ColorTemperatureConverterPage />;
}
