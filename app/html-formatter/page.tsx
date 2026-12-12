import { HtmlFormatterPage } from "@/components/tools/html-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-formatter");

export default function Page() {
    return <HtmlFormatterPage />;
}
