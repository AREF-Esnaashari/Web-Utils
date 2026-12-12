import { RuleOf72Page } from "@/components/tools/rule-of-72";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rule-of-72");

export default function Page() {
    return <RuleOf72Page />;
}
