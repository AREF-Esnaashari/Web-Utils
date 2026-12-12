import { TitleCasePage } from "@/components/tools/title-case";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("title-case");

export default function Page() {
    return <TitleCasePage />;
}
