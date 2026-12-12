import { XmlToJsonPage } from "@/components/tools/xml-to-json";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("xml-to-json");

export default function Page() {
    return <XmlToJsonPage />;
}
