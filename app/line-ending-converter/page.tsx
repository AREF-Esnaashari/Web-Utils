import { LineEndingConverterPage } from "@/components/tools/line-ending-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-ending-converter");

export default function Page() {
    return <LineEndingConverterPage />;
}
