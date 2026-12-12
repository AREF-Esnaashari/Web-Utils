import { MailMergePage } from "@/components/tools/mail-merge";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mail-merge");

export default function Page() {
    return <MailMergePage />;
}
