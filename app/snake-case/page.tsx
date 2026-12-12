import { SnakeCasePage } from "@/components/tools/snake-case";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("snake-case");

export default function Page() {
    return <SnakeCasePage />;
}
