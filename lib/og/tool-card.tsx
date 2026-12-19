import { readFile } from "node:fs/promises";
import path from "node:path";
import { TOOL_OG_IMAGE_HEIGHT as HEIGHT, TOOL_OG_IMAGE_WIDTH as WIDTH, type ToolOgCard } from "@/lib/og/og-image";
import { ogIconDataUrl } from "@/lib/og/icons";

/**
 * The Open Graph card for one tool, rendered by Satori (next/og) at build time.
 *
 * Satori quirks this layout works around:
 * - Every element with more than one child needs display: flex.
 * - CSS radial gradients and large box-shadow blurs leave hard edges once resvg rasterizes them,
 *   so the glow is an SVG radialGradient image instead.
 * - overflow: hidden draws a visible box behind text, so long URLs are shortened in code.
 */

const GLOW = `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">` +
        `<defs><radialGradient id="g" cx="964" cy="315" r="560" gradientUnits="userSpaceOnUse">` +
        `<stop offset="0" stop-color="#fff" stop-opacity="0.15"/>` +
        `<stop offset="0.3" stop-color="#fff" stop-opacity="0.08"/>` +
        `<stop offset="0.6" stop-color="#fff" stop-opacity="0.025"/>` +
        `<stop offset="1" stop-color="#fff" stop-opacity="0"/>` +
        `</radialGradient></defs><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#g)"/></svg>`,
).toString("base64")}`;

const BADGES = [
    ["cloud-off", "No uploads"],
    ["user-x", "No sign-up"],
    ["wifi-off", "Works offline"],
] as const;

type Font = { name: string; data: Buffer; weight: 400 | 500 | 600 | 700; style: "normal" };

let assets: Promise<{ fonts: Font[]; logo: string }> | undefined;

/**
 * Static Geist TTFs from the `geist` package (Satori cannot read the variable font the site loads)
 * and the logo. Loaded once per build worker.
 */
export function loadOgAssets() {
    assets ??= (async () => {
        const fontDir = path.join(process.cwd(), "node_modules", "geist", "dist", "fonts", "geist-sans");
        const font = async (file: string, weight: Font["weight"]): Promise<Font> => ({
            name: "Geist",
            data: await readFile(path.join(fontDir, file)),
            weight,
            style: "normal",
        });
        const fonts = await Promise.all([
            font("Geist-Regular.ttf", 400),
            font("Geist-Medium.ttf", 500),
            font("Geist-SemiBold.ttf", 600),
            font("Geist-Bold.ttf", 700),
        ]);
        const logo = `data:image/svg+xml;base64,${(await readFile(path.join(process.cwd(), "public", "logo.svg"))).toString("base64")}`;
        return { fonts, logo };
    })();
    return assets;
}

function shortUrl(slug: string, max = 46) {
    const url = `webutils.site/${slug}`;
    return url.length <= max ? url : `${url.slice(0, max - 1)}…`;
}

function titleSize(title: string) {
    return title.length <= 16 ? 76 : title.length <= 26 ? 66 : 56;
}

const pill = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    padding: "0 16px",
    borderRadius: 999,
    fontSize: 17,
    fontWeight: 500,
    color: "#e4e4e7",
    backgroundColor: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
} as const;

export function ToolOgCardView({ card, logo }: { card: ToolOgCard; logo: string }) {
    const size = titleSize(card.title);
    return (
        <div
            style={{
                width: WIDTH,
                height: HEIGHT,
                display: "flex",
                position: "relative",
                backgroundColor: "#09090b",
                color: "#fafafa",
                fontFamily: "Geist",
            }}
        >
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
            <img src={GLOW} width={WIDTH} height={HEIGHT} alt="" style={{ position: "absolute", left: 0, top: 0 }} />
            <div
                style={{
                    position: "absolute",
                    right: 96,
                    top: 175,
                    width: 280,
                    height: 280,
                    borderRadius: 56,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundImage: "linear-gradient(160deg, #ffffff, #d4d4d8)",
                }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
                <img src={ogIconDataUrl(card.icon, "#09090b")} width={132} height={132} alt="" />
            </div>
            <div
                style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: WIDTH,
                    height: HEIGHT,
                    padding: "64px 72px",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 600, letterSpacing: -0.5 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
                    <img src={logo} width={52} height={52} alt="" style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.14)" }} />
                    Web Utils
                </div>
                <div style={{ display: "flex", marginTop: 64 }}>
                    <div style={pill}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
                        <img src={ogIconDataUrl(card.icon, "#d4d4d8")} width={18} height={18} alt="" />
                        {card.category}
                    </div>
                </div>
                <div
                    style={{
                        display: "block",
                        marginTop: 22,
                        width: 680,
                        fontSize: size,
                        fontWeight: 700,
                        lineHeight: 1.05,
                        letterSpacing: -0.025 * size,
                        lineClamp: 2,
                    }}
                >
                    {card.title}
                </div>
                <div style={{ display: "block", marginTop: 20, width: 640, fontSize: 24, lineHeight: 1.4, color: "#a1a1aa", lineClamp: 3 }}>
                    {card.description}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: "auto" }}>
                    {BADGES.map(([icon, label]) => (
                        <div key={label} style={pill}>
                            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
                            <img src={ogIconDataUrl(icon, "#e4e4e7", 2)} width={17} height={17} alt="" />
                            {label}
                        </div>
                    ))}
                    <div style={{ display: "flex", marginLeft: "auto", fontSize: 20, fontWeight: 500, color: "#a1a1aa" }}>
                        {shortUrl(card.slug)}
                    </div>
                </div>
            </div>
        </div>
    );
}
