import { SemverParserPage } from "@/components/tools/semver-parser";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("semver-parser");

export default function Page() {
    return <SemverParserPage />;
}
