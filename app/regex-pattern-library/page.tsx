import { RegexPatternLibraryPage } from "@/components/tools/regex-pattern-library";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-pattern-library");

export default function Page() {
    return <RegexPatternLibraryPage />;
}
