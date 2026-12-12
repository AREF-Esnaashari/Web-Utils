import { UnicodeCharacterInspectorPage } from "@/components/tools/unicode-character-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-character-inspector");

export default function Page() {
    return <UnicodeCharacterInspectorPage />;
}
