import { BoxShadowGeneratorPage } from "@/components/tools/box-shadow-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("box-shadow-generator");

export default function Page() {
    return <BoxShadowGeneratorPage />;
}
