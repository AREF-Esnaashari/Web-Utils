import { GitignoreGeneratorPage } from "@/components/tools/gitignore-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gitignore-generator");

export default function Page() {
    return <GitignoreGeneratorPage />;
}
