import { EmailSubjectTesterPage } from "@/components/tools/email-subject-tester";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("email-subject-tester");

export default function Page() {
    return <EmailSubjectTesterPage />;
}
