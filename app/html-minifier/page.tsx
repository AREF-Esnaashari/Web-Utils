import { HtmlMinifierPage } from "@/components/tools/html-minifier";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-minifier");

export default function Page() {
    return <HtmlMinifierPage />;
}
