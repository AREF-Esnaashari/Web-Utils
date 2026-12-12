import { RegexMatchExtractorPage } from "@/components/tools/regex-match-extractor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-match-extractor");

export default function Page() {
    return <RegexMatchExtractorPage />;
}
