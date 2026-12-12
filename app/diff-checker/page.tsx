import { DiffCheckerPage } from "@/components/tools/diff-checker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("diff-checker");

export default function Page() {
    return <DiffCheckerPage />;
}
