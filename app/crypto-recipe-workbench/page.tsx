import { CryptoRecipeWorkbenchPage } from "@/components/tools/crypto-recipe-workbench";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("crypto-recipe-workbench");

export default function Page() {
    return <CryptoRecipeWorkbenchPage />;
}
