import { NeumorphismGeneratorPage } from "@/components/tools/neumorphism-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("neumorphism-generator");

export default function Page() {
    return <NeumorphismGeneratorPage />;
}
