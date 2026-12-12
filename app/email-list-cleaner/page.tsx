import { EmailListCleanerPage } from "@/components/tools/email-list-cleaner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("email-list-cleaner");

export default function Page() {
    return <EmailListCleanerPage />;
}
