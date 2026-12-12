import { AsciiTablePage } from "@/components/tools/ascii-table";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ascii-table");

export default function Page() {
    return <AsciiTablePage />;
}
