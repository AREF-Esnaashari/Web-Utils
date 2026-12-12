import { LoremIpsumGeneratorPage } from "@/components/tools/lorem-ipsum-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("lorem-ipsum-generator");

export default function Page() {
    return <LoremIpsumGeneratorPage />;
}
