import { XmlValidatorPage } from "@/components/tools/xml-validator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("xml-validator");

export default function Page() {
    return <XmlValidatorPage />;
}
