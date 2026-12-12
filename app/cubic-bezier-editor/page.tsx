import { CubicBezierEditorPage } from "@/components/tools/cubic-bezier-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cubic-bezier-editor");

export default function Page() {
    return <CubicBezierEditorPage />;
}
