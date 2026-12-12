import { CssFormatterPage } from "@/components/tools/css-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-formatter");

export default function Page() {
    return <CssFormatterPage />;
}
