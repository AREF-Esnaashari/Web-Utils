// Data model, templates, JSON import/export and SVG export for the
// system-design diagram tool. Pure functions only; the canvas lives in
// components/system-design.

export const NODE_WIDTH = 176;
export const NODE_HEIGHT = 64;

export const COMPONENT_GROUPS = ["Clients & edge", "Compute", "Data", "Messaging", "Platform"] as const;
export type ComponentGroup = (typeof COMPONENT_GROUPS)[number];

export const COMPONENT_KINDS = {
    client: { label: "Client", group: "Clients & edge", hint: "Web, mobile or desktop app" },
    user: { label: "User", group: "Clients & edge", hint: "A person or external actor" },
    dns: { label: "DNS", group: "Clients & edge", hint: "Resolves names to addresses" },
    cdn: { label: "CDN", group: "Clients & edge", hint: "Caches static content near users" },
    "load-balancer": { label: "Load balancer", group: "Clients & edge", hint: "Spreads traffic across instances" },
    "api-gateway": { label: "API gateway", group: "Clients & edge", hint: "Routing, auth and rate limits" },
    service: { label: "Service", group: "Compute", hint: "Stateless application server" },
    worker: { label: "Worker", group: "Compute", hint: "Background job processor" },
    function: { label: "Function", group: "Compute", hint: "Serverless function" },
    scheduler: { label: "Scheduler", group: "Compute", hint: "Runs jobs on a schedule" },
    database: { label: "SQL database", group: "Data", hint: "Relational, transactional storage" },
    nosql: { label: "NoSQL store", group: "Data", hint: "Key-value or document store" },
    cache: { label: "Cache", group: "Data", hint: "In-memory key-value cache" },
    "object-storage": { label: "Object storage", group: "Data", hint: "Files, images and backups" },
    search: { label: "Search index", group: "Data", hint: "Full-text search" },
    warehouse: { label: "Data warehouse", group: "Data", hint: "Analytics and reporting" },
    queue: { label: "Queue", group: "Messaging", hint: "Point-to-point work queue" },
    stream: { label: "Event stream", group: "Messaging", hint: "Pub/sub log of events" },
    notification: { label: "Notifications", group: "Messaging", hint: "Email, SMS and push" },
    auth: { label: "Auth", group: "Platform", hint: "Identity and sessions" },
    monitoring: { label: "Monitoring", group: "Platform", hint: "Metrics, logs and traces" },
    "external-api": { label: "External API", group: "Platform", hint: "Third-party service" },
} as const satisfies Record<string, { label: string; group: ComponentGroup; hint: string }>;

export type ComponentKind = keyof typeof COMPONENT_KINDS;

export function isComponentKind(value: unknown): value is ComponentKind {
    return typeof value === "string" && Object.prototype.hasOwnProperty.call(COMPONENT_KINDS, value);
}

export interface DesignNode {
    id: string;
    kind: ComponentKind;
    label: string;
    x: number;
    y: number;
}

export interface DesignEdge {
    id: string;
    source: string;
    target: string;
    label?: string;
    /** Asynchronous calls (events, queues) are drawn dashed. */
    async?: boolean;
}

export interface Diagram {
    nodes: DesignNode[];
    edges: DesignEdge[];
}

// ---------------------------------------------------------------- templates

type T = [id: string, kind: ComponentKind, label: string, col: number, row: number];
type E = [source: string, target: string, label?: string, async?: boolean];

function build(nodes: T[], edges: E[]): Diagram {
    return {
        nodes: nodes.map(([id, kind, label, col, row]) => ({ id, kind, label, x: col * 230, y: row * 120 })),
        edges: edges.map(([source, target, label, async], i) => ({
            id: `e${i + 1}`,
            source,
            target,
            ...(label ? { label } : {}),
            ...(async ? { async } : {}),
        })),
    };
}

export interface DesignTemplate {
    id: string;
    label: string;
    description: string;
    diagram: Diagram;
}

export const TEMPLATES: DesignTemplate[] = [
    {
        id: "web-app",
        label: "Three-tier web app",
        description: "CDN, load balancer, app servers, cache and a primary database with a read replica.",
        diagram: build(
            [
                ["client", "client", "Browser", 0, 1],
                ["cdn", "cdn", "CDN", 1, 0],
                ["lb", "load-balancer", "Load balancer", 1, 2],
                ["app", "service", "App servers", 2, 2],
                ["cache", "cache", "Redis cache", 3, 1],
                ["db", "database", "Postgres primary", 3, 2],
                ["replica", "database", "Read replica", 3, 3],
                ["assets", "object-storage", "Static assets", 2, 0],
            ],
            [
                ["client", "cdn", "static files"],
                ["cdn", "assets", "origin"],
                ["client", "lb", "HTTPS"],
                ["lb", "app"],
                ["app", "cache", "read-through"],
                ["app", "db", "writes"],
                ["db", "replica", "replication", true],
                ["app", "replica", "reads"],
            ],
        ),
    },
    {
        id: "url-shortener",
        label: "URL shortener",
        description: "Write path creates short codes; the hot read path is served from cache, with click analytics streamed out.",
        diagram: build(
            [
                ["user", "user", "User", 0, 1],
                ["gw", "api-gateway", "API gateway", 1, 1],
                ["write", "service", "Shorten service", 2, 0],
                ["read", "service", "Redirect service", 2, 2],
                ["ids", "service", "ID generator", 3, 0],
                ["cache", "cache", "Code → URL cache", 3, 2],
                ["store", "nosql", "URL store", 4, 1],
                ["events", "stream", "Click events", 3, 3],
                ["wh", "warehouse", "Analytics", 4, 3],
            ],
            [
                ["user", "gw"],
                ["gw", "write", "POST /links"],
                ["gw", "read", "GET /:code"],
                ["write", "ids", "next id"],
                ["write", "store", "save"],
                ["read", "cache", "lookup"],
                ["cache", "store", "miss"],
                ["read", "events", "click", true],
                ["events", "wh", "", true],
            ],
        ),
    },
    {
        id: "chat",
        label: "Chat / messaging",
        description: "WebSocket gateways fan messages out through an event stream; offline users get push notifications.",
        diagram: build(
            [
                ["client", "client", "Mobile & web", 0, 1],
                ["lb", "load-balancer", "L4 load balancer", 1, 1],
                ["ws", "service", "WebSocket gateway", 2, 1],
                ["auth", "auth", "Auth", 2, 0],
                ["chat", "service", "Chat service", 3, 1],
                ["stream", "stream", "Message stream", 3, 2],
                ["msgs", "nosql", "Messages", 4, 1],
                ["presence", "cache", "Presence", 3, 0],
                ["push", "notification", "Push", 4, 2],
            ],
            [
                ["client", "lb", "WebSocket"],
                ["lb", "ws"],
                ["ws", "auth", "verify token"],
                ["ws", "chat", "send"],
                ["chat", "msgs", "persist"],
                ["chat", "presence", "who is online"],
                ["chat", "stream", "fan-out", true],
                ["stream", "ws", "deliver", true],
                ["stream", "push", "offline users", true],
            ],
        ),
    },
    {
        id: "upload-pipeline",
        label: "Media upload pipeline",
        description: "Direct-to-storage uploads with a queue of processing jobs and a CDN for delivery.",
        diagram: build(
            [
                ["client", "client", "Uploader", 0, 1],
                ["api", "service", "Upload API", 1, 1],
                ["raw", "object-storage", "Raw uploads", 2, 0],
                ["queue", "queue", "Transcode jobs", 2, 2],
                ["worker", "worker", "Transcoders", 3, 2],
                ["out", "object-storage", "Processed media", 3, 0],
                ["db", "database", "Media metadata", 1, 3],
                ["cdn", "cdn", "CDN", 4, 1],
            ],
            [
                ["client", "api", "request upload URL"],
                ["client", "raw", "PUT file"],
                ["api", "db", "create record"],
                ["raw", "queue", "object created", true],
                ["queue", "worker", "", true],
                ["worker", "out", "renditions"],
                ["worker", "db", "mark ready"],
                ["cdn", "out", "origin"],
            ],
        ),
    },
];

export const EMPTY_DIAGRAM: Diagram = { nodes: [], edges: [] };

// ---------------------------------------------------------------- JSON

export const FILE_FORMAT = "webutils.system-design";
export const FILE_VERSION = 1;

export function serializeDiagram(diagram: Diagram): string {
    return JSON.stringify({ format: FILE_FORMAT, version: FILE_VERSION, ...diagram }, null, 2);
}

/** Parses an exported file (or a bare {nodes, edges} object). Throws a readable Error. */
export function parseDiagram(json: string): Diagram {
    let data: unknown;
    try {
        data = JSON.parse(json);
    } catch {
        throw new Error("The file is not valid JSON.");
    }
    if (!data || typeof data !== "object") throw new Error("The file does not contain a diagram.");
    const { nodes, edges } = data as { nodes?: unknown; edges?: unknown };
    if (!Array.isArray(nodes) || !Array.isArray(edges)) throw new Error('A diagram needs "nodes" and "edges" arrays.');

    const out: Diagram = { nodes: [], edges: [] };
    const ids = new Set<string>();
    nodes.forEach((n, i) => {
        const node = n as Partial<DesignNode>;
        if (typeof node?.id !== "string" || node.id === "") throw new Error(`Node ${i + 1} has no id.`);
        if (ids.has(node.id)) throw new Error(`Two nodes share the id "${node.id}".`);
        if (!isComponentKind(node.kind)) throw new Error(`Node "${node.id}" has an unknown kind "${String(node.kind)}".`);
        if (!Number.isFinite(node.x) || !Number.isFinite(node.y)) throw new Error(`Node "${node.id}" needs numeric x and y.`);
        ids.add(node.id);
        out.nodes.push({ id: node.id, kind: node.kind, label: String(node.label ?? COMPONENT_KINDS[node.kind].label), x: node.x!, y: node.y! });
    });
    edges.forEach((e, i) => {
        const edge = e as Partial<DesignEdge>;
        if (!ids.has(edge?.source as string) || !ids.has(edge?.target as string)) {
            throw new Error(`Connection ${i + 1} points to a node that doesn't exist.`);
        }
        out.edges.push({
            id: typeof edge.id === "string" && edge.id ? edge.id : `e${i + 1}`,
            source: edge.source!,
            target: edge.target!,
            ...(edge.label ? { label: String(edge.label) } : {}),
            ...(edge.async ? { async: true } : {}),
        });
    });
    return out;
}

// ---------------------------------------------------------------- SVG export

const escapeXml = (s: string) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]!);

/** Where the line from a box's centre towards (tx, ty) leaves the box. */
export function boxExit(cx: number, cy: number, tx: number, ty: number, w = NODE_WIDTH, h = NODE_HEIGHT): [number, number] {
    const dx = tx - cx;
    const dy = ty - cy;
    if (dx === 0 && dy === 0) return [cx, cy];
    const scale = Math.min(dx === 0 ? Infinity : w / 2 / Math.abs(dx), dy === 0 ? Infinity : h / 2 / Math.abs(dy));
    return [cx + dx * scale, cy + dy * scale];
}

export interface SvgTheme {
    background: string;
    nodeFill: string;
    nodeStroke: string;
    text: string;
    muted: string;
    edge: string;
}

export const LIGHT_SVG_THEME: SvgTheme = { background: "#ffffff", nodeFill: "#fafafa", nodeStroke: "#d4d4d4", text: "#171717", muted: "#737373", edge: "#525252" };
export const DARK_SVG_THEME: SvgTheme = { background: "#0a0a0a", nodeFill: "#171717", nodeStroke: "#404040", text: "#fafafa", muted: "#a3a3a3", edge: "#a3a3a3" };

/** A standalone SVG document of the diagram, cropped to its content plus a margin. */
export function diagramToSvg(diagram: Diagram, theme: SvgTheme = LIGHT_SVG_THEME): string {
    const margin = 32;
    const minX = Math.min(0, ...diagram.nodes.map((n) => n.x)) - margin;
    const minY = Math.min(0, ...diagram.nodes.map((n) => n.y)) - margin;
    const maxX = Math.max(NODE_WIDTH, ...diagram.nodes.map((n) => n.x + NODE_WIDTH)) + margin;
    const maxY = Math.max(NODE_HEIGHT, ...diagram.nodes.map((n) => n.y + NODE_HEIGHT)) + margin;
    const width = Math.ceil(maxX - minX);
    const height = Math.ceil(maxY - minY);
    const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
    const font = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";

    const edges = diagram.edges
        .map((e) => {
            const a = byId.get(e.source);
            const b = byId.get(e.target);
            if (!a || !b) return "";
            const [acx, acy] = [a.x + NODE_WIDTH / 2, a.y + NODE_HEIGHT / 2];
            const [bcx, bcy] = [b.x + NODE_WIDTH / 2, b.y + NODE_HEIGHT / 2];
            const [x1, y1] = boxExit(acx, acy, bcx, bcy);
            const [x2, y2] = boxExit(bcx, bcy, acx, acy);
            const dash = e.async ? ' stroke-dasharray="6 4"' : "";
            const line = `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${theme.edge}" stroke-width="1.5"${dash} marker-end="url(#arrow)"/>`;
            if (!e.label) return line;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;
            const w = e.label.length * 6.2 + 10;
            return `${line}<rect x="${(mx - w / 2).toFixed(1)}" y="${(my - 9).toFixed(1)}" width="${w.toFixed(1)}" height="18" rx="4" fill="${theme.background}"/><text x="${mx.toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="middle" font-size="11" fill="${theme.muted}">${escapeXml(e.label)}</text>`;
        })
        .join("");

    const nodes = diagram.nodes
        .map((n) => {
            const kind = COMPONENT_KINDS[n.kind].label;
            return `<g transform="translate(${n.x} ${n.y})"><rect width="${NODE_WIDTH}" height="${NODE_HEIGHT}" rx="10" fill="${theme.nodeFill}" stroke="${theme.nodeStroke}" stroke-width="1.5"/><text x="${NODE_WIDTH / 2}" y="28" text-anchor="middle" font-size="14" font-weight="600" fill="${theme.text}">${escapeXml(n.label)}</text><text x="${NODE_WIDTH / 2}" y="46" text-anchor="middle" font-size="11" fill="${theme.muted}">${escapeXml(kind)}</text></g>`;
        })
        .join("");

    return (
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${minX} ${minY} ${width} ${height}" font-family="${font}">` +
        `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="${theme.edge}"/></marker></defs>` +
        `<rect x="${minX}" y="${minY}" width="${width}" height="${height}" fill="${theme.background}"/>` +
        edges +
        nodes +
        `</svg>`
    );
}
