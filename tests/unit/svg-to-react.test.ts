import { describe, expect, it } from "vitest";
import { strToU8 } from "fflate";
import { svgToReact, svgToReactComponent } from "@/lib/svg-tools";

const ICON = `<?xml version="1.0" encoding="UTF-8"?>
<!-- exported -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24" class="icon">
  <defs>
    <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#f00"/><stop offset="1" stop-color="#00f"/></linearGradient>
    <clipPath id="c"><rect width="24" height="24"/></clipPath>
  </defs>
  <g clip-path="url(#c)" style="fill-opacity: 0.5; --tone: red">
    <path d="M0 0h24v24H0z" fill="url(#g)" stroke-width="2" onclick="alert(1)"/>
    <use xlink:href="#p"/>
  </g>
  <text x="2" y="20" font-family="A &amp; B">Hi &lt;3</text>
  <script>alert(1)</script>
</svg>`;

describe("svgToReact", () => {
    const out = svgToReact(ICON, { componentName: "ArrowIcon" });

    it("emits a typed component that spreads props onto the root svg", () => {
        expect(out).toContain('import type { SVGProps } from "react";');
        expect(out).toContain("export default function ArrowIcon(props: SVGProps<SVGSVGElement>) {");
        expect(out).toMatch(/<svg [^>]*viewBox="0 0 24 24" className="icon" \{\.\.\.props\}>/);
    });

    it("converts attribute names, styles, entities and keeps structure", () => {
        expect(out).toContain('xmlnsXlink="http://www.w3.org/1999/xlink"');
        expect(out).not.toContain('xmlns="');
        expect(out).toContain('<linearGradient id="g" x1="0" x2="1">');
        expect(out).toContain('stopColor="#f00"');
        expect(out).toContain('clipPath="url(#c)"');
        expect(out).toContain('style={{ fillOpacity: "0.5", "--tone": "red" }}');
        expect(out).toContain('strokeWidth="2"');
        expect(out).toContain('<use xlinkHref="#p" />');
        expect(out).toContain('fontFamily="A & B"');
        expect(out).toContain('{"Hi <3"}');
        expect(out).toContain("</svg>");
    });

    it("drops scripts and inline event handlers", () => {
        expect(out).not.toMatch(/script|onclick|alert/i);
    });

    it("can emit JavaScript", () => {
        const js = svgToReact("<svg><path d='M0 0'/></svg>", { typescript: false });
        expect(js).not.toContain("SVGProps");
        expect(js).toContain("export default function SvgIcon(props) {");
        expect(js).toContain('<path d="M0 0" />');
    });

    it("rejects malformed SVG and bad component names", () => {
        expect(() => svgToReact("<svg><g></svg>")).toThrow(/well formed/);
        expect(() => svgToReact("<svg><g>")).toThrow(/Missing closing tag/);
        expect(() => svgToReact("<div></div>")).toThrow(/<svg> root/);
        expect(() => svgToReact("<svg/>", { componentName: "icon" })).toThrow(/uppercase/);
    });

    it("reads one uploaded file through the tool wrapper", () => {
        const r = svgToReactComponent([{ name: "a.svg", bytes: strToU8("<svg/>") }], { componentName: "A", language: "jsx" });
        expect(r.text).toContain("export default function A(props) {");
        expect(() => svgToReactComponent([], {})).toThrow(/one SVG/);
    });
});
