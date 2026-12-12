import { JavascriptFormatterPage } from "@/components/tools/javascript-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("javascript-formatter");

export default function Page() {
    return <JavascriptFormatterPage />;
}
