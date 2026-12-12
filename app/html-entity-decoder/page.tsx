import { HtmlEntityDecoderPage } from "@/components/tools/html-entity-decoder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-entity-decoder");

export default function Page() {
    return <HtmlEntityDecoderPage />;
}
