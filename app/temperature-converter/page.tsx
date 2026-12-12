import { TemperatureConverterPage } from "@/components/tools/temperature-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("temperature-converter");

export default function Page() {
    return <TemperatureConverterPage />;
}
