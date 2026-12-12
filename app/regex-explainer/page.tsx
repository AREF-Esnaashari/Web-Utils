import { RegexExplainerPage } from "@/components/tools/regex-explainer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-explainer");

export default function Page() {
    return <RegexExplainerPage />;
}
