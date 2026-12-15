export interface PdfPageBox {
    page: number;
    widthPt: number;
    heightPt: number;
    widthMm: number;
    heightMm: number;
    rotation: number;
}

const NAMED_PAGE_SIZES: { name: string; width: number; height: number }[] = [
    { name: "A3", width: 841.89, height: 1190.55 },
    { name: "A4", width: 595.28, height: 841.89 },
    { name: "A5", width: 419.53, height: 595.28 },
    { name: "Letter", width: 612, height: 792 },
    { name: "Legal", width: 612, height: 1008 },
    { name: "Tabloid", width: 792, height: 1224 },
];

export function pageBoxPaperName(box: Pick<PdfPageBox, "widthPt" | "heightPt">): string {
    const short = Math.min(box.widthPt, box.heightPt);
    const long = Math.max(box.widthPt, box.heightPt);
    const match = NAMED_PAGE_SIZES.find(
        (size) => Math.abs(size.width - short) <= 2 && Math.abs(size.height - long) <= 2,
    );
    return match?.name ?? "Custom";
}

export function pageBoxOrientation(box: Pick<PdfPageBox, "widthPt" | "heightPt">): "portrait" | "landscape" | "square" {
    if (Math.abs(box.widthPt - box.heightPt) < 0.5) return "square";
    return box.widthPt > box.heightPt ? "landscape" : "portrait";
}

export function formatPageBoxes(boxes: PdfPageBox[], fileName?: string): string {
    if (boxes.length === 0) return "No pages found.";
    const heading = fileName
        ? `${fileName} - ${boxes.length} page${boxes.length === 1 ? "" : "s"}`
        : `${boxes.length} page${boxes.length === 1 ? "" : "s"}`;
    const lines = [
        heading,
        [
            "Page",
            "Width (pt)",
            "Height (pt)",
            "Width (mm)",
            "Height (mm)",
            "Paper",
            "Orientation",
            "Rotation",
        ].join("\t"),
    ];
    for (const box of boxes) {
        lines.push(
            [
                box.page,
                box.widthPt,
                box.heightPt,
                box.widthMm,
                box.heightMm,
                pageBoxPaperName(box),
                pageBoxOrientation(box),
                `${box.rotation}°`,
            ].join("\t"),
        );
    }
    const counts = new Map<string, number>();
    for (const box of boxes) {
        const name = pageBoxPaperName(box);
        counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    lines.push("", [...counts.entries()].map(([name, count]) => `${name}: ${count}`).join(", "));
    if (counts.size > 1) lines.push(`Mixed page sizes: ${counts.size} different sizes.`);
    return lines.join("\n");
}

export function pageBoxesCsv(boxes: PdfPageBox[]): string {
    const escape = (value: string | number) => {
        const text = String(value);
        return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
    };
    const rows = [
        ["page", "width_pt", "height_pt", "width_mm", "height_mm", "paper", "orientation", "rotation_deg"],
        ...boxes.map((box) => [
            box.page,
            box.widthPt,
            box.heightPt,
            box.widthMm,
            box.heightMm,
            pageBoxPaperName(box),
            pageBoxOrientation(box),
            box.rotation,
        ]),
    ];
    return `${rows.map((row) => row.map(escape).join(",")).join("\n")}\n`;
}
