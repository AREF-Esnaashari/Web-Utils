import { PermutationCombinationPage } from "@/components/tools/permutation-combination";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("permutation-combination");

export default function Page() {
    return <PermutationCombinationPage />;
}
