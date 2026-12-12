import { DiceRollerPage } from "@/components/tools/dice-roller";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dice-roller");

export default function Page() {
    return <DiceRollerPage />;
}
