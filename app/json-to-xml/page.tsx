import { JsonToXmlPage } from "@/components/tools/json-to-xml";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-to-xml");

export default function Page() {
    return <JsonToXmlPage />;
}
