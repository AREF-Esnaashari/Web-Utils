import { CursiveTextGeneratorPage } from "@/components/tools/cursive-text-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cursive-text-generator");

export default function Page() {
    return <CursiveTextGeneratorPage />;
}
