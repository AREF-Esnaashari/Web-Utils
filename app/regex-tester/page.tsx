import { RegexTesterPage } from "@/components/tools/regex-tester";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-tester");

export default function Page() {
    return <RegexTesterPage />;
}
