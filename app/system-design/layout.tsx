import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/system-design",
    title: "System Design Diagram Tool – Architecture Diagram Maker",
    description: "Draw system design and software architecture diagrams: drag load balancers, services, databases, caches, queues and CDNs onto a canvas, connect them, start from templates, and export SVG or JSON. Runs in your browser.",
    keywords: [
        "system design diagram",
        "architecture diagram tool",
        "system design tool online",
        "software architecture diagram",
        "cloud architecture diagram",
        "system design interview",
        "draw system design",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "22 system components: clients, DNS, CDN, load balancer, API gateway, services, workers, databases, caches, queues, streams and more",
        "Drag-and-drop canvas with labelled and asynchronous (dashed) connections",
        "Templates: three-tier web app, URL shortener, chat, media upload pipeline",
        "Autosave in the browser, JSON save and open",
        "SVG export in light or dark theme",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
