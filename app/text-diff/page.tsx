import { TextDiffPage } from "@/components/tools/text-diff";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-diff");

export default function Page() {
    return <TextDiffPage />;
}
