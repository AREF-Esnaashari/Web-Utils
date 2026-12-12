import { TableFormatConverterPage } from "@/components/tools/table-format-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("table-format-converter");

export default function Page() {
    return <TableFormatConverterPage />;
}
