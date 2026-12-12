import { FilmGrainPage } from "@/components/tools/film-grain";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("film-grain");

export default function Page() {
    return <FilmGrainPage />;
}
