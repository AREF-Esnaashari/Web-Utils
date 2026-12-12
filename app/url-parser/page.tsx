import { UrlParserPage } from "@/components/tools/url-parser";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("url-parser");

export default function Page() {
    return <UrlParserPage />;
}
