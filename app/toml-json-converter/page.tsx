import { TomlJsonConverterPage } from "@/components/tools/toml-json-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("toml-json-converter");

export default function Page() {
    return <TomlJsonConverterPage />;
}
