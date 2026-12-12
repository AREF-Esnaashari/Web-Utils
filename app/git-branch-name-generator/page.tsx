import { GitBranchNameGeneratorPage } from "@/components/tools/git-branch-name-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("git-branch-name-generator");

export default function Page() {
    return <GitBranchNameGeneratorPage />;
}
