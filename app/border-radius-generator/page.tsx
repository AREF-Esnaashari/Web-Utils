import { BorderRadiusGeneratorPage } from "@/components/tools/border-radius-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("border-radius-generator");

export default function Page() {
    return <BorderRadiusGeneratorPage />;
}
