import { FormatToolLayout, formatMetadata } from "@/components/view/format-tool";

export const metadata = formatMetadata("svg");

export default function Layout({ children }: { children: React.ReactNode }) {
    return <FormatToolLayout format="svg">{children}</FormatToolLayout>;
}
