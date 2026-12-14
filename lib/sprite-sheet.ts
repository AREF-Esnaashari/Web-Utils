/**
 * DOM-free layout helpers for the Sprite Sheet Generator so they run in
 * Node tests (vitest has no canvas) as well as in the browser.
 *
 * Every sprite is drawn at the size of the largest input image, centred
 * in a cell that adds `padding` px on each side (so neighbouring sprites
 * sit `2 * padding` apart), and `margin` px frames the whole sheet.
 */

export interface SpriteImageSize {
    width: number;
    height: number;
}

export interface SpriteSheetOptions {
    /** Column count; omit, 0, or auto to lay out roughly square. */
    columns?: number;
    /** Space (px) around each sprite inside its cell. Defaults to 4. */
    padding?: number;
    /** Space (px) around the whole sheet. Defaults to 4. */
    margin?: number;
}

export interface SpritePlacement {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface SpriteSheetLayout {
    columns: number;
    rows: number;
    cellWidth: number;
    cellHeight: number;
    width: number;
    height: number;
    placements: SpritePlacement[];
}

export const DEFAULT_SPRITE_PADDING = 4;
export const DEFAULT_SPRITE_MARGIN = 4;

function assertNonNegativeInteger(value: number, label: string): void {
    if (!Number.isInteger(value) || value < 0) {
        throw new Error(`${label} must be a whole number of 0 or more.`);
    }
}

/** Columns for an automatic (roughly square) sheet of `count` sprites. */
export function autoSpriteColumns(count: number): number {
    if (!Number.isInteger(count) || count < 1) {
        throw new Error("Add an image first.");
    }
    return Math.max(1, Math.ceil(Math.sqrt(count)));
}

/**
 * Lay out `sizes` on a sprite sheet. Throws an actionable error for an
 * empty list, an unreadable (non-positive / non-finite) image size, or
 * invalid layout options.
 */
export function computeSpriteSheetLayout(
    sizes: readonly SpriteImageSize[],
    options: SpriteSheetOptions = {},
): SpriteSheetLayout {
    if (!sizes.length) {
        throw new Error("Add an image first.");
    }
    for (const size of sizes) {
        if (
            !Number.isFinite(size.width) ||
            !Number.isFinite(size.height) ||
            size.width <= 0 ||
            size.height <= 0
        ) {
            throw new Error("Could not read an image. Try PNG, JPEG or WebP files.");
        }
    }

    const padding = options.padding ?? DEFAULT_SPRITE_PADDING;
    const margin = options.margin ?? DEFAULT_SPRITE_MARGIN;
    assertNonNegativeInteger(padding, "Padding");
    assertNonNegativeInteger(margin, "Margin");

    const requestedColumns = options.columns ?? 0;
    if (!Number.isInteger(requestedColumns) || requestedColumns < 0) {
        throw new Error("Columns must be a whole number of 0 or more (0 means automatic).");
    }
    const columns = Math.min(
        sizes.length,
        requestedColumns > 0 ? requestedColumns : autoSpriteColumns(sizes.length),
    );
    const rows = Math.ceil(sizes.length / columns);

    const spriteWidth = Math.max(...sizes.map((size) => Math.ceil(size.width)));
    const spriteHeight = Math.max(...sizes.map((size) => Math.ceil(size.height)));
    const cellWidth = spriteWidth + padding * 2;
    const cellHeight = spriteHeight + padding * 2;
    const width = columns * cellWidth + margin * 2;
    const height = rows * cellHeight + margin * 2;

    const placements: SpritePlacement[] = sizes.map((_, index) => {
        const col = index % columns;
        const row = Math.floor(index / columns);
        return {
            x: margin + col * cellWidth + padding,
            y: margin + row * cellHeight + padding,
            width: spriteWidth,
            height: spriteHeight,
        };
    });

    return { columns, rows, cellWidth, cellHeight, width, height, placements };
}

/**
 * Parse `columns`/`padding`/`margin` fields (as passed to runCatalogTool)
 * into layout options. Empty and "0" columns mean automatic; empty
 * padding/margin fall back to the defaults.
 */
export function spriteSheetOptionsFromFields(
    fields: Record<string, string>,
): Required<Omit<SpriteSheetOptions, "columns">> & { columns: number } {
    const parse = (raw: string | undefined, label: string, fallback: number): number => {
        if (raw === undefined || raw.trim() === "") return fallback;
        const value = Number(raw);
        if (!Number.isFinite(value)) {
            throw new Error(`${label} must be a number.`);
        }
        return value;
    };

    const columns = parse(fields.columns, "Columns", 0);
    const padding = parse(fields.padding, "Padding", DEFAULT_SPRITE_PADDING);
    const margin = parse(fields.margin, "Margin", DEFAULT_SPRITE_MARGIN);
    if (!Number.isInteger(columns) || columns < 0) {
        throw new Error("Columns must be a whole number of 0 or more (0 means automatic).");
    }
    assertNonNegativeInteger(padding, "Padding");
    assertNonNegativeInteger(margin, "Margin");
    return { columns, padding, margin };
}
