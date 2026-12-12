import { SvgSpriteBuilderPage } from "@/components/tools/svg-sprite-builder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-sprite-builder");

export default function Page() {
    return <SvgSpriteBuilderPage />;
}
