import { JsonpathTesterPage } from "@/components/tools/jsonpath-tester";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jsonpath-tester");

export default function Page() {
    return <JsonpathTesterPage />;
}
