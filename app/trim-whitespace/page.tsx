import { TrimWhitespacePage } from "@/components/tools/trim-whitespace";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("trim-whitespace");

export default function Page() {
    return <TrimWhitespacePage />;
}
