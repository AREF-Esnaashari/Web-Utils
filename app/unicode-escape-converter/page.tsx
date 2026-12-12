import { UnicodeEscapeConverterPage } from "@/components/tools/unicode-escape-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-escape-converter");

export default function Page() {
    return <UnicodeEscapeConverterPage />;
}
