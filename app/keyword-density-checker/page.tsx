import { KeywordDensityCheckerPage } from "@/components/tools/keyword-density-checker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("keyword-density-checker");

export default function Page() {
    return <KeywordDensityCheckerPage />;
}
