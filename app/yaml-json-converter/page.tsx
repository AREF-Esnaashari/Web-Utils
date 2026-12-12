import { YamlJsonConverterPage } from "@/components/tools/yaml-json-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("yaml-json-converter");

export default function Page() {
    return <YamlJsonConverterPage />;
}
