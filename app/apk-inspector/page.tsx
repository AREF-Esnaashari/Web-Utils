import { ApkInspectorPage } from "@/components/tools/apk-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("apk-inspector");

export default function Page() {
    return <ApkInspectorPage />;
}
