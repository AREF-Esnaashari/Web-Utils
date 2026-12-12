import { HtmlValidatorPage } from "@/components/tools/html-validator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-validator");

export default function Page() {
    return <HtmlValidatorPage />;
}
