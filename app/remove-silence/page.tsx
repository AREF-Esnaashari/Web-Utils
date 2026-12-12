import { RemoveSilencePage } from "@/components/tools/remove-silence";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-silence");

export default function Page() {
    return <RemoveSilencePage />;
}
