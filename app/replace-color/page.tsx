import { ReplaceColorPage } from "@/components/tools/replace-color";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("replace-color");

export default function Page() {
    return <ReplaceColorPage />;
}
