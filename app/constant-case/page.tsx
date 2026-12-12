import { ConstantCasePage } from "@/components/tools/constant-case";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("constant-case");

export default function Page() {
    return <ConstantCasePage />;
}
