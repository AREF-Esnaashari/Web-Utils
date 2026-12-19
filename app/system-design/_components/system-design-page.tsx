"use client";

import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import ReactFlow, {
    Background,
    ConnectionMode,
    Controls,
    Handle,
    MarkerType,
    MiniMap,
    Position,
    ReactFlowProvider,
    addEdge,
    useEdgesState,
    useNodesState,
    useReactFlow,
    type Connection,
    type Edge,
    type Node,
    type NodeProps,
} from "reactflow";
import "reactflow/dist/style.css";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
    Activity,
    Boxes,
    Bell,
    CalendarClock,
    Cloud,
    Cpu,
    Database,
    DatabaseZap,
    Download,
    FileJson,
    FolderOpen,
    Globe,
    HardDrive,
    KeyRound,
    LayoutTemplate,
    ListOrdered,
    Monitor,
    Network,
    Plug,
    Radio,
    Search,
    Server,
    Split,
    Trash2,
    User,
    Warehouse,
    Workflow,
    Zap,
    type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
    COMPONENT_GROUPS,
    COMPONENT_KINDS,
    DARK_SVG_THEME,
    LIGHT_SVG_THEME,
    NODE_HEIGHT,
    NODE_WIDTH,
    TEMPLATES,
    type ComponentKind,
    type Diagram,
    diagramToSvg,
    parseDiagram,
    serializeDiagram,
} from "@/lib/system-design";

const ICONS: Record<ComponentKind, LucideIcon> = {
    client: Monitor,
    user: User,
    dns: Globe,
    cdn: Cloud,
    "load-balancer": Split,
    "api-gateway": Network,
    service: Server,
    worker: Cpu,
    function: Zap,
    scheduler: CalendarClock,
    database: Database,
    nosql: DatabaseZap,
    cache: HardDrive,
    "object-storage": Boxes,
    search: Search,
    warehouse: Warehouse,
    queue: ListOrdered,
    stream: Radio,
    notification: Bell,
    auth: KeyRound,
    monitoring: Activity,
    "external-api": Plug,
};

const STORAGE_KEY = "webutils.system-design.diagram";
const DRAG_MIME = "application/x-webutils-component";

interface NodeData {
    kind: ComponentKind;
    label: string;
}

const HANDLE = "!size-2.5 !border-2 !border-background !bg-muted-foreground opacity-0 transition-opacity group-hover:opacity-100";

const ComponentNode = memo(function ComponentNode({ data, selected }: NodeProps<NodeData>) {
    const Icon = ICONS[data.kind];
    return (
        <div
            className={cn(
                "group flex items-center gap-3 rounded-[10px] border-[1.5px] bg-card px-3 text-card-foreground shadow-sm",
                selected ? "border-primary ring-2 ring-primary/20" : "border-border",
            )}
            style={{ width: NODE_WIDTH, height: NODE_HEIGHT }}
        >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted">
                <Icon className="size-5" />
            </span>
            <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">{data.label}</span>
                <span className="block truncate text-[11px] text-muted-foreground">{COMPONENT_KINDS[data.kind].label}</span>
            </span>
            {/* Loose connection mode: every handle can start or end a connection. */}
            <Handle id="t" type="source" position={Position.Top} className={HANDLE} />
            <Handle id="r" type="source" position={Position.Right} className={HANDLE} />
            <Handle id="b" type="source" position={Position.Bottom} className={HANDLE} />
            <Handle id="l" type="source" position={Position.Left} className={HANDLE} />
        </div>
    );
});

const NODE_TYPES = { component: ComponentNode };

function edgeStyle(async: boolean): Partial<Edge> {
    return {
        type: "smoothstep",
        markerEnd: { type: MarkerType.ArrowClosed, width: 18, height: 18 },
        style: { strokeWidth: 1.5, ...(async ? { strokeDasharray: "6 4" } : {}) },
        animated: false,
        labelBgPadding: [6, 3],
        labelBgBorderRadius: 4,
    };
}

function toFlow(d: Diagram): { nodes: Node<NodeData>[]; edges: Edge[] } {
    return {
        nodes: d.nodes.map((n) => ({ id: n.id, type: "component", position: { x: n.x, y: n.y }, data: { kind: n.kind, label: n.label } })),
        edges: d.edges.map((e) => ({ id: e.id, source: e.source, target: e.target, label: e.label, data: { async: !!e.async }, ...edgeStyle(!!e.async) })),
    };
}

function fromFlow(nodes: Node<NodeData>[], edges: Edge[]): Diagram {
    return {
        nodes: nodes.map((n) => ({ id: n.id, kind: n.data.kind, label: n.data.label, x: Math.round(n.position.x), y: Math.round(n.position.y) })),
        edges: edges.map((e) => ({
            id: e.id,
            source: e.source,
            target: e.target,
            ...(typeof e.label === "string" && e.label ? { label: e.label } : {}),
            ...(e.data?.async ? { async: true } : {}),
        })),
    };
}

function downloadText(name: string, text: string, type: string) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = Object.assign(document.createElement("a"), { href: url, download: name });
    a.click();
    URL.revokeObjectURL(url);
}

function loadSaved(): Diagram {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return parseDiagram(saved);
    } catch {
        // Fall back to the first template.
    }
    return TEMPLATES[0].diagram;
}

export function SystemDesignPage() {
    return (
        <ReactFlowProvider>
            <SystemDesignInner />
        </ReactFlowProvider>
    );
}

function SystemDesignInner() {
    const [nodes, setNodes, onNodesChange] = useNodesState<NodeData>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [loaded, setLoaded] = useState(false);
    const { screenToFlowPosition, fitView } = useReactFlow();
    const { resolvedTheme } = useTheme();
    const fileRef = useRef<HTMLInputElement>(null);
    const counter = useRef(0);

    const load = useCallback(
        (d: Diagram) => {
            const flow = toFlow(d);
            setNodes(flow.nodes);
            setEdges(flow.edges);
            requestAnimationFrame(() => fitView({ padding: 0.15, duration: 300 }));
        },
        [setNodes, setEdges, fitView],
    );

    // localStorage is only readable after mount.
    useEffect(() => {
        load(loadSaved());
        setLoaded(true); // eslint-disable-line react-hooks/set-state-in-effect -- marks the one-time restore as done
    }, [load]);

    // Autosave, debounced.
    useEffect(() => {
        if (!loaded) return;
        const t = setTimeout(() => {
            try {
                localStorage.setItem(STORAGE_KEY, serializeDiagram(fromFlow(nodes, edges)));
            } catch {
                // Storage full or blocked; the diagram simply isn't persisted.
            }
        }, 400);
        return () => clearTimeout(t);
    }, [nodes, edges, loaded]);

    const selectedNode = nodes.find((n) => n.selected);
    const selectedEdge = edges.find((e) => e.selected);

    const addComponent = useCallback(
        (kind: ComponentKind, position?: { x: number; y: number }) => {
            const id = `${kind}-${Date.now().toString(36)}-${counter.current++}`;
            const pos = position ?? screenToFlowPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
            setNodes((ns) => [
                ...ns.map((n) => ({ ...n, selected: false })),
                { id, type: "component", position: { x: pos.x - NODE_WIDTH / 2, y: pos.y - NODE_HEIGHT / 2 }, data: { kind, label: COMPONENT_KINDS[kind].label }, selected: true },
            ]);
        },
        [screenToFlowPosition, setNodes],
    );

    const onConnect = useCallback(
        (c: Connection) => {
            if (!c.source || !c.target || c.source === c.target) return;
            setEdges((es) => addEdge({ ...c, id: `e-${Date.now().toString(36)}-${counter.current++}`, data: { async: false }, ...edgeStyle(false) }, es));
        },
        [setEdges],
    );

    const updateNode = (id: string, patch: Partial<NodeData>) => setNodes((ns) => ns.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...patch } } : n)));
    const updateEdge = (id: string, label: string, async: boolean) =>
        setEdges((es) => es.map((e) => (e.id === id ? { ...e, label, data: { async }, ...edgeStyle(async), selected: e.selected } : e)));

    const deleteSelected = () => {
        const removed = new Set(nodes.filter((n) => n.selected).map((n) => n.id));
        setNodes((ns) => ns.filter((n) => !n.selected));
        setEdges((es) => es.filter((e) => !e.selected && !removed.has(e.source) && !removed.has(e.target)));
    };

    const exportSvg = () => {
        const svg = diagramToSvg(fromFlow(nodes, edges), resolvedTheme === "dark" ? DARK_SVG_THEME : LIGHT_SVG_THEME);
        downloadText("system-design.svg", svg, "image/svg+xml");
    };

    const importFile = async (file: File) => {
        try {
            load(parseDiagram(await file.text()));
            toast.success(`Opened ${file.name}`);
        } catch (e) {
            toast.error((e as Error).message);
        }
    };

    const palette = useMemo(
        () => COMPONENT_GROUPS.map((group) => ({ group, kinds: (Object.keys(COMPONENT_KINDS) as ComponentKind[]).filter((k) => COMPONENT_KINDS[k].group === group) })),
        [],
    );

    return (
        <div className="flex h-full w-full flex-col bg-background">
            <div className="flex flex-wrap items-center gap-2 border-b px-3 py-2">
                <h1 className="mr-2 flex items-center gap-2 text-base font-bold">
                    <Workflow className="size-5" /> System Design
                </h1>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-1"><LayoutTemplate className="size-4" /> Templates</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-80">
                        {TEMPLATES.map((t) => (
                            <DropdownMenuItem key={t.id} onSelect={() => load(t.diagram)} className="flex-col items-start gap-0.5">
                                <span className="font-semibold">{t.label}</span>
                                <span className="text-xs text-muted-foreground">{t.description}</span>
                            </DropdownMenuItem>
                        ))}
                        <DropdownMenuItem onSelect={() => load({ nodes: [], edges: [] })}>Blank canvas</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" size="sm" className="gap-1" onClick={() => fileRef.current?.click()}>
                    <FolderOpen className="size-4" /> Open
                </Button>
                <input
                    ref={fileRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void importFile(f);
                        e.target.value = "";
                    }}
                />
                <Button variant="outline" size="sm" className="gap-1" onClick={() => downloadText("system-design.json", serializeDiagram(fromFlow(nodes, edges)), "application/json")}>
                    <FileJson className="size-4" /> Save JSON
                </Button>
                <Button size="sm" className="gap-1" onClick={exportSvg} disabled={nodes.length === 0}>
                    <Download className="size-4" /> Export SVG
                </Button>
                <span className="ml-auto hidden text-xs text-muted-foreground md:inline">
                    Drag components onto the canvas · drag between edges of two boxes to connect · Delete removes the selection
                </span>
            </div>

            <div className="flex min-h-0 flex-1">
                <aside className="hidden w-52 shrink-0 overflow-y-auto border-r p-2 custom-scrollbar sm:block" aria-label="Components">
                    {palette.map(({ group, kinds }) => (
                        <div key={group} className="mb-3">
                            <p className="px-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{group}</p>
                            {kinds.map((k) => {
                                const Icon = ICONS[k];
                                return (
                                    <button
                                        key={k}
                                        type="button"
                                        draggable
                                        onDragStart={(e) => {
                                            e.dataTransfer.setData(DRAG_MIME, k);
                                            e.dataTransfer.effectAllowed = "move";
                                        }}
                                        onClick={() => addComponent(k)}
                                        title={COMPONENT_KINDS[k].hint}
                                        className="flex w-full cursor-grab items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted active:cursor-grabbing"
                                    >
                                        <Icon className="size-4 text-muted-foreground" /> {COMPONENT_KINDS[k].label}
                                    </button>
                                );
                            })}
                        </div>
                    ))}
                </aside>

                <div
                    className="relative min-w-0 flex-1"
                    onDragOver={(e) => {
                        if (e.dataTransfer.types.includes(DRAG_MIME)) {
                            e.preventDefault();
                            e.dataTransfer.dropEffect = "move";
                        }
                    }}
                    onDrop={(e) => {
                        const kind = e.dataTransfer.getData(DRAG_MIME);
                        if (!(kind in COMPONENT_KINDS)) return;
                        e.preventDefault();
                        addComponent(kind as ComponentKind, screenToFlowPosition({ x: e.clientX, y: e.clientY }));
                    }}
                >
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        nodeTypes={NODE_TYPES}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        connectionMode={ConnectionMode.Loose}
                        deleteKeyCode={["Delete", "Backspace"]}
                        snapToGrid
                        snapGrid={[16, 16]}
                        minZoom={0.2}
                        proOptions={{ hideAttribution: true }}
                    >
                        <Background gap={16} size={1} />
                        <Controls showInteractive={false} />
                        <MiniMap pannable zoomable className="!hidden md:!block" />
                    </ReactFlow>

                    {nodes.length === 0 && loaded && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-muted-foreground">
                            Drag a component from the left, or pick a template to start from.
                        </div>
                    )}

                    {(selectedNode || selectedEdge) && (
                        <div className="absolute right-3 top-3 z-10 w-64 space-y-3 rounded-lg border bg-card p-3 shadow-lg">
                            {selectedNode && (
                                <>
                                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{COMPONENT_KINDS[selectedNode.data.kind].label}</p>
                                    <label className="block space-y-1 text-xs font-semibold">
                                        Name
                                        <Input value={selectedNode.data.label} onChange={(e) => updateNode(selectedNode.id, { label: e.target.value })} className="h-8" />
                                    </label>
                                </>
                            )}
                            {!selectedNode && selectedEdge && (
                                <>
                                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Connection</p>
                                    <label className="block space-y-1 text-xs font-semibold">
                                        Label
                                        <Input
                                            value={typeof selectedEdge.label === "string" ? selectedEdge.label : ""}
                                            onChange={(e) => updateEdge(selectedEdge.id, e.target.value, !!selectedEdge.data?.async)}
                                            placeholder="e.g. HTTPS, writes, events"
                                            className="h-8"
                                        />
                                    </label>
                                    <label className="flex items-center justify-between text-xs font-semibold">
                                        Asynchronous (dashed)
                                        <Switch
                                            checked={!!selectedEdge.data?.async}
                                            onCheckedChange={(v) => updateEdge(selectedEdge.id, typeof selectedEdge.label === "string" ? selectedEdge.label : "", v)}
                                        />
                                    </label>
                                </>
                            )}
                            <Button variant="outline" size="sm" className="w-full gap-1 text-destructive" onClick={deleteSelected}>
                                <Trash2 className="size-4" /> Delete
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
