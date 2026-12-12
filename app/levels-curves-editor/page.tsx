import { LevelsCurvesEditorPage } from "@/components/tools/levels-curves-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("levels-curves-editor");

export default function Page() {
    return <LevelsCurvesEditorPage />;
}
