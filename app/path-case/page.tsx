import { PathCasePage } from "@/components/tools/path-case";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("path-case");

export default function Page() {
    return <PathCasePage />;
}
