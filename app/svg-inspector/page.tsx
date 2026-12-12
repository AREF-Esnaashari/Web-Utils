import { SvgInspectorPage } from "@/components/tools/svg-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-inspector");

export default function Page() {
    return <SvgInspectorPage />;
}
