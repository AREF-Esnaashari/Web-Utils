import { StringEscaperPage } from "@/components/tools/string-escaper";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("string-escaper");

export default function Page() {
    return <StringEscaperPage />;
}
