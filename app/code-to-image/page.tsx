import { CodeToImagePage } from "@/components/tools/code-to-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("code-to-image");

export default function Page() {
    return <CodeToImagePage />;
}
