import { GlassmorphismGeneratorPage } from "@/components/tools/glassmorphism-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("glassmorphism-generator");

export default function Page() {
    return <GlassmorphismGeneratorPage />;
}
