import { ExtractEmailsPage } from "@/components/tools/extract-emails";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-emails");

export default function Page() {
    return <ExtractEmailsPage />;
}
