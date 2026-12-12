import { HtmlToJsxPage } from "@/components/tools/html-to-jsx";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-to-jsx");

export default function Page() {
    return <HtmlToJsxPage />;
}
