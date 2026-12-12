import { LowercasePage } from "@/components/tools/lowercase";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("lowercase");

export default function Page() {
    return <LowercasePage />;
}
