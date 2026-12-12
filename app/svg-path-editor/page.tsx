import { SvgPathEditorPage } from "@/components/tools/svg-path-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-path-editor");

export default function Page() {
    return <SvgPathEditorPage />;
}
