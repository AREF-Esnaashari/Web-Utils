import { TextRepeaterPage } from "@/components/tools/text-repeater";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-repeater");

export default function Page() {
    return <TextRepeaterPage />;
}
