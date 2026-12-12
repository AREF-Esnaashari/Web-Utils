import {
    Clock,
    Database,
    FileCode,
    type LucideIcon,
    Shield,
    PenTool,
    FilePlus,
    Eye,
    Key,
    Clapperboard,
    Bug,
    Video,
    ImagePlus,
    Workflow,
    CircuitBoard,
    QrCode,
    Waypoints,
    FileSignature,
    FileSearch,
    Network,
    Globe,
    Braces,
    FileText,
    Table,
    Image as ImageIcon,
    Smartphone,
    Atom,
    FileCode2,
    ListTree
} from 'lucide-react';
import { PREVIEWABLE_FORMATS, routeForFormat } from '@/lib/formats';
import { seoForFormat } from '@/lib/format-labels';

const FORMAT_ICONS: Record<string, LucideIcon> = {
    html: Globe,
    json: Braces,
    yaml: ListTree,
    react: Atom,
    markdown: FileText,
    xml: FileCode2,
    svg: ImageIcon,
    csv: Table,
    'android-xml': Smartphone,
};

export interface ToolSubOption {
    name: string;
    href: string;
}

export interface Tool {
    id: string;
    name: string;
    description: string;
    href: string;
    category: string;
    status: 'Available' | 'Coming Soon' | 'Beta';
    icon: LucideIcon;
    subOptions?: ToolSubOption[];
    isNew?: boolean;
}

export interface Category {
    id: string;
    label: string;
    description: string;
}

export const TOOL_CATEGORIES: Category[] = [
    {
        id: "core",
        label: "Core Workspace",
        description: "Primary development environments for coding and previewing"
    },
    {
        id: "formats",
        label: "Document Formats",
        description: "Format-specific viewers for HTML, XML, CSV, etc."
    },
    {
        id: "time",
        label: "Time & Date",
        description: "Comprehensive epoch, timezone, and duration utilities"
    },
    {
        id: "crypto",
        label: "Cryptography",
        description: "Hashing, encryption, and secure text processing"
    },
    {
        id: "media",
        label: "Media & Assets",
        description: "Converters and optimizers for images, videos, and fonts"
    },
    {
        id: "utilities",
        label: "Utilities",
        description: "Practical generators and everyday developer utilities"
    }
];

export const TOOLS: Tool[] = [
    {
        id: "draw-tool",
        name: "Quick Draw",
        description: "Simple canvas-based sketching and drawing tool for quick ideas",
        href: "/draw",
        category: "core",
        status: "Available",
        icon: PenTool,
        isNew: true
    },
    {
        id: "editor",
        name: "Code Editor",
        description: "Professional Monaco-based editor with syntax highlighting, auto-save, and formatting",
        href: "/editor",
        category: "core",
        status: "Available",
        icon: FileCode
    },
    // {
    //     id: "ide",
    //     name: "Power IDE",
    //     description: "Integrated development environment with real-time feedback and advanced debugging",
    //     href: "/ide",
    //     category: "core",
    //     status: "Available",
    //     icon: Rocket
    // },
    // One tool per format, each at its own top-level URL (see FORMAT_ROUTES).
    ...PREVIEWABLE_FORMATS.map((fmt): Tool => ({
        id: `format-${fmt}`,
        name: seoForFormat(fmt).title,
        description: seoForFormat(fmt).description,
        href: routeForFormat(fmt),
        category: "formats",
        status: "Available",
        icon: FORMAT_ICONS[fmt] ?? Eye,
    })),
    {
        id: "epoch-converter",
        name: "Epoch Converter",
        description: "Convert between Unix timestamps and human-readable dates",
        href: "/time",
        category: "time",
        status: "Available",
        icon: Clock
    },
    {
        id: "password-tool",
        name: "Password Generator & Checker",
        description: "Generate highly secure passwords and check their strength against leaked databases using WebAssembly",
        href: "/password",
        category: "crypto",
        status: "Available",
        icon: Key
    },
    {
        id: "uuid-generator",
        name: "UUID Generator",
        description: "Generate v4 UUIDs for your applications and tests",
        href: "/crypto",
        category: "crypto",
        status: "Available",
        icon: Shield,
        isNew: true
    },
    {
        id: "dummy-file",
        name: "Dummy File Generator",
        description: "Create placeholder files of any size or type for testing",
        href: "/dummy",
        category: "core",
        status: "Available",
        icon: FilePlus,
        isNew: true
    },
    {
        id: "sql-visualizer",
        name: "SQL Visualizer",
        description: "Turn CREATE TABLE statements into ER diagrams and SELECT queries into readable execution pipelines",
        href: "/sql-visualization",
        category: "core",
        status: "Available",
        icon: Database,
        isNew: true
    },
    {
        id: "code-video",
        name: "Code Typing Video",
        description: "Turn a code snippet into a typing-animation video with playback controls, then export as 4K/120fps MP4 or a PNG snapshot",
        href: "/code-video",
        category: "media",
        status: "Available",
        icon: Clapperboard,
        isNew: true
    },
    {
        id: "uml-editor",
        name: "UML Diagram Editor",
        description: "Write class, sequence, activity, state and use case diagrams as text, preview them live, and export SVG or PNG",
        href: "/uml",
        category: "core",
        status: "Available",
        icon: Workflow,
        isNew: true
    },
    {
        id: "circuit-simulator",
        name: "Circuit Simulator",
        description: "Wire up batteries, resistors, bulbs, LEDs, switches and capacitors and watch voltages and currents update live",
        href: "/circuit",
        category: "core",
        status: "Available",
        icon: CircuitBoard,
        isNew: true
    },
    {
        id: "code-visualizer",
        name: "Code Visualizer",
        description: "Step through JavaScript or Python line by line and watch variables, the call stack, and heap objects update live",
        href: "/code-visualizer",
        category: "core",
        status: "Available",
        icon: Bug,
        isNew: true
    },
    {
        id: "video-editor",
        name: "Video Editor",
        description: "Trim a video and adjust brightness, contrast, saturation, rotation, and flip, then export the clip as WebM",
        href: "/video-editor",
        category: "media",
        status: "Available",
        icon: Video,
        isNew: true
    },
    {
        id: "image-editor",
        name: "Image Editor",
        description: "Crop, resize, rotate, and color-adjust an image, then export it as PNG or JPEG",
        href: "/image-editor",
        category: "media",
        status: "Available",
        icon: ImagePlus,
        isNew: true
    },
    {
        id: "qr-code-generator",
        name: "QR Code Generator",
        description: "Generate customizable QR codes for URLs, text, email, phone numbers, and Wi-Fi",
        href: "/qr",
        category: "utilities",
        status: "Available",
        icon: QrCode,
        isNew: true
    },
    {
        id: "api-client",
        name: "API Client",
        description: "Send GET, POST, PUT, PATCH and DELETE requests, edit params, headers and body, inspect the response and copy it as cURL",
        href: "/api-client",
        category: "core",
        status: "Available",
        icon: Waypoints,
        isNew: true
    },
    {
        id: "digital-signature",
        name: "Digital Signature",
        description: "Generate a key pair, sign text or files, and verify signatures with ECDSA, Ed25519 or RSA-PSS using Web Crypto",
        href: "/signature",
        category: "crypto",
        status: "Available",
        icon: FileSignature,
        isNew: true
    },
    {
        id: "ai-image-checker",
        name: "AI Image Checker",
        description: "See whether an image carries AI-generation metadata: C2PA Content Credentials, IPTC digital source type and generator parameters",
        href: "/ai-image-checker",
        category: "media",
        status: "Available",
        icon: FileSearch,
        isNew: true
    },
    {
        id: "system-design",
        name: "System Design",
        description: "Drag load balancers, services, databases, caches and queues onto a canvas, connect them, and export architecture diagrams as SVG",
        href: "/system-design",
        category: "core",
        status: "Available",
        icon: Network,
        isNew: true
    }
];
