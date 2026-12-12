import { SvgOptimizerPage } from "@/components/tools/svg-optimizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-optimizer");

export default function Page() {
    return <SvgOptimizerPage />;
}
