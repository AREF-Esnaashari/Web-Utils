import { XpathTesterPage } from "@/components/tools/xpath-tester";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("xpath-tester");

export default function Page() {
    return <XpathTesterPage />;
}
