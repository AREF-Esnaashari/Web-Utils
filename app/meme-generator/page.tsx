import { MemeGeneratorPage } from "@/components/tools/meme-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("meme-generator");

export default function Page() {
    return <MemeGeneratorPage />;
}
