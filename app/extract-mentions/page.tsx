import { ExtractMentionsPage } from "@/components/tools/extract-mentions";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-mentions");

export default function Page() {
    return <ExtractMentionsPage />;
}
