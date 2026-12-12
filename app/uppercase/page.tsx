import { UppercasePage } from "@/components/tools/uppercase";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("uppercase");

export default function Page() {
    return <UppercasePage />;
}
