import { describe, expect, it } from "vitest";
import {
    backgroundPattern,
    blobPath,
    borderRadius,
    boxShadow,
    clipPath,
    cssButton,
    cssFilterFromColor,
    cssGradient,
    cssGrid,
    cssKeyframes,
    cssLoader,
    cssTriangle,
    cubicBezier,
    darkModePalette,
    declarationsToStyle,
    filterForColor,
    flexbox,
    glassmorphism,
    neumorphism,
    svgWave,
    textShadow,
    type CssGeneratorResult,
} from "@/lib/css-generators";

const css = (r: CssGeneratorResult) => {
    if (!r.ok) throw new Error(r.error);
    return r.css;
};
const err = (r: CssGeneratorResult) => (r.ok ? "" : r.error);

describe("css generators", () => {
    it("converts declarations to React style objects", () => {
        expect(declarationsToStyle("box-shadow: 0 1px 2px rgb(0 0 0 / 0.5); --x: 1; -webkit-text-fill-color: transparent")).toEqual({ boxShadow: "0 1px 2px rgb(0 0 0 / 0.5)", "--x": "1", WebkitTextFillColor: "transparent" });
    });
    it("builds shadows and radii", () => {
        expect(css(boxShadow({ x: "0", y: "10", blur: "30", spread: "-5", color: "#000000", opacity: "25", box: "#fff", background: "#eee" }))).toBe(".box {\n    box-shadow: 0px 10px 30px -5px rgb(0 0 0 / 0.25);\n}");
        expect(css(textShadow({ x: "1", y: "2", blur: "3", color: "#ff0000", opacity: "100", text: "#000", background: "#fff" }))).toContain("text-shadow: 1px 2px 3px rgb(255 0 0 / 1)");
        expect(css(borderRadius({ unit: "px", tl: "8", tr: "8", br: "8", bl: "8", color: "#000" }))).toContain("border-radius: 8px;");
        expect(css(borderRadius({ unit: "%", tl: "50", tr: "0", br: "50", bl: "0", color: "#000" }))).toContain("border-radius: 50% 0% 50% 0%;");
        expect(err(boxShadow({ x: "500", y: "0", blur: "0", spread: "0", color: "#000", opacity: "10", box: "#fff", background: "#fff" }))).toMatch(/from -100 to 100/);
    });
    it("rejects unsafe colour values", () => {
        expect(err(boxShadow({ x: "0", y: "0", blur: "0", spread: "0", color: "red; } body { display: none", opacity: "10", box: "#fff", background: "#fff" }))).toMatch(/must be a colour/);
    });
    it("builds triangles, gradients and patterns", () => {
        expect(css(cssTriangle({ direction: "up", width: "100", height: "80", color: "#f00" }))).toContain("border-bottom: 80px solid #f00");
        expect(css(cssGradient({ type: "linear", angle: "90", c1: "#000", p1: "0", c2: "#fff", p2: "100" }))).toContain("background: linear-gradient(90deg, #000 0%, #fff 100%)");
        expect(css(cssGradient({ type: "conic", angle: "45", c1: "#000", p1: "0", c2: "#fff", p2: "100" }))).toContain("conic-gradient(from 45deg");
        expect(err(cssGradient({ type: "linear", angle: "0", c1: "#000", p1: "0" }))).toMatch(/at least two colours/);
        expect(css(backgroundPattern({ pattern: "grid", size: "20", color: "#000", background: "#fff" }))).toContain("background-size: 20px 20px");
    });
    it("builds surfaces and buttons", () => {
        expect(css(glassmorphism({ blur: "10", transparency: "20", saturation: "150", radius: "16", color: "#ffffff" }))).toContain("backdrop-filter: blur(10px) saturate(150%)");
        expect(css(neumorphism({ color: "#e0e5ec", distance: "10", blur: "20", intensity: "15", radius: "30", shape: "pressed" }))).toMatch(/box-shadow: inset 10px 10px 20px #[0-9a-f]{6}, inset -10px -10px 20px #[0-9a-f]{6}/);
        expect(css(cssButton({ label: "Go", style: "outline", background: "#4f46e5", color: "#fff", radius: "8", paddingY: "10", paddingX: "20", fontSize: "16" }))).toContain(".button:focus-visible");
    });
    it("builds clip paths, loaders and keyframes", () => {
        expect(css(clipPath({ shape: "triangle", c1: "#000", c2: "#fff" }))).toContain("clip-path: polygon(50% 0%, 0% 100%, 100% 100%)");
        expect(css(clipPath({ shape: "triangle", custom: "0 0, 100 0, 50 100", c1: "#000", c2: "#fff" }))).toContain("polygon(0% 0%, 100% 0%, 50% 100%)");
        expect(err(clipPath({ custom: "1 2", c1: "#000", c2: "#fff" }))).toMatch(/at least three/);
        expect(css(cssLoader({ type: "spinner", color: "#6366f1", size: "48", speed: "1" }))).toContain("@keyframes wu-spin");
        const kf = css(cssKeyframes({ preset: "bounce", duration: "1", delay: "0", easing: "ease", iterations: "infinite", fill: "both", color: "#000" }));
        expect(kf).toContain("@keyframes bounce");
        expect(kf).toContain("animation: bounce 1s ease 0s infinite both");
    });
    it("builds curves, layouts and SVG shapes", () => {
        const bez = cubicBezier({ x1: "0.25", y1: "0.1", x2: "0.25", y2: "1", duration: "0.4" });
        expect(css(bez)).toContain("transition: transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)");
        expect(err(cubicBezier({ x1: "2", y1: "0", x2: "0", y2: "0", duration: "1" }))).toMatch(/x1/);
        expect(css(cssGrid({ columns: "3", rows: "2", gap: "16" }))).toContain("grid-template-columns: repeat(3, 1fr)");
        expect(css(cssGrid({ columns: "3", rows: "2", gap: "16", responsive: "true", minWidth: "200" }))).toContain("repeat(auto-fill, minmax(200px, 1fr))");
        expect(css(flexbox({ direction: "column", wrap: "wrap", justify: "center", align: "center", gap: "8", items: "3" }))).toContain("flex-direction: column");
        expect(blobPath(1, 6, 0.5)).toMatch(/^M[\d.]+,[\d.]+( Q[\d.,]+ [\d.,]+){6} Z$/);
        const wave = svgWave({ height: "200", waves: "3", amplitude: "40", layers: "2", seed: "1", color: "#000", position: "bottom" });
        expect(wave.ok && wave.svg?.match(/<path /g)?.length).toBe(2);
    });
    it("finds a filter that recolours black and builds theme variables", () => {
        expect(filterForColor([225, 29, 72]).loss).toBeLessThan(25);
        expect(css(cssFilterFromColor({ color: "#e11d48", seed: "1" }))).toMatch(/filter: invert\(\d+%\) sepia/);
        const theme = css(darkModePalette({ brand: "#6366f1", tone: "neutral" }));
        expect(theme).toContain("@media (prefers-color-scheme: dark)");
        expect(theme).toContain("--primary: #6366f1;");
    });
});
