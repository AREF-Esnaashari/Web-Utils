import { CharacterCounterPage } from "@/components/tools/character-counter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("character-counter");

export default function Page() {
    return <CharacterCounterPage />;
}
