import { RandomPickerPage } from "@/components/tools/random-picker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-picker");

export default function Page() {
    return <RandomPickerPage />;
}
