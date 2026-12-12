import { ContrastCheckerPage } from "@/components/tools/contrast-checker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("contrast-checker");

export default function Page() {
    return <ContrastCheckerPage />;
}
