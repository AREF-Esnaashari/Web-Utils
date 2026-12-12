import { DateFormatConverterPage } from "@/components/tools/date-format-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("date-format-converter");

export default function Page() {
    return <DateFormatConverterPage />;
}
