import { TextEncodingConverterPage } from "@/components/tools/text-encoding-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-encoding-converter");

export default function Page() {
    return <TextEncodingConverterPage />;
}
