import { UserAgentParserPage } from "@/components/tools/user-agent-parser";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("user-agent-parser");

export default function Page() {
    return <UserAgentParserPage />;
}
