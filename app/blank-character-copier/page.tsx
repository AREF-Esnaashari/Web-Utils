import { BlankCharacterCopierPage } from "@/components/tools/blank-character-copier";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("blank-character-copier");

export default function Page() {
    return <BlankCharacterCopierPage />;
}
