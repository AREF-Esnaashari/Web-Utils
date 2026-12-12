import { RegexSplitterPage } from "@/components/tools/regex-splitter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-splitter");

export default function Page() {
    return <RegexSplitterPage />;
}
