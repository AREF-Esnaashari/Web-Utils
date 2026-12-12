import { SvgToReactComponentPage } from "@/components/tools/svg-to-react-component";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-to-react-component");

export default function Page() {
    return <SvgToReactComponentPage />;
}
