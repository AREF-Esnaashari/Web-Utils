import { TextRedactorPage } from "@/components/tools/text-redactor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-redactor");

export default function Page() {
    return <TextRedactorPage />;
}
