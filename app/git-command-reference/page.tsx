import { GitCommandReferencePage } from "@/components/tools/git-command-reference";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("git-command-reference");

export default function Page() {
    return <GitCommandReferencePage />;
}
