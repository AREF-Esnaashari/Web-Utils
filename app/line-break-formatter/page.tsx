import { LineBreakFormatterPage } from "@/components/tools/line-break-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-break-formatter");

export default function Page() {
    return <LineBreakFormatterPage />;
}
