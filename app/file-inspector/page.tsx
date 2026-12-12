import { FileInspectorPage } from "@/components/tools/file-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-inspector");

export default function Page() {
    return <FileInspectorPage />;
}
