import { FormatToolLayout, formatMetadata } from "@/components/view/format-tool";

export const metadata = formatMetadata("csv");

export default function Layout({ children }: { children: React.ReactNode }) {
    return <FormatToolLayout format="csv">{children}</FormatToolLayout>;
}
