import { FormatToolLayout, formatMetadata } from "@/components/view/format-tool";

export const metadata = formatMetadata("react");

export default function Layout({ children }: { children: React.ReactNode }) {
    return <FormatToolLayout format="react">{children}</FormatToolLayout>;
}
