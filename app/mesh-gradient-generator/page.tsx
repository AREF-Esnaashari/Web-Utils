import { MeshGradientGeneratorPage } from "@/components/tools/mesh-gradient-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mesh-gradient-generator");

export default function Page() {
    return <MeshGradientGeneratorPage />;
}
