import { HtmlEntityEncoderPage } from "@/components/tools/html-entity-encoder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-entity-encoder");

export default function Page() {
    return <HtmlEntityEncoderPage />;
}
