import { WhitespaceVisualizerPage } from "@/components/tools/whitespace-visualizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("whitespace-visualizer");

export default function Page() {
    return <WhitespaceVisualizerPage />;
}
