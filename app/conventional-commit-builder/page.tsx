import { ConventionalCommitBuilderPage } from "@/components/tools/conventional-commit-builder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("conventional-commit-builder");

export default function Page() {
    return <ConventionalCommitBuilderPage />;
}
