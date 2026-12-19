import { has } from "@/lib/catalog/shared";
export function runDesign(slug: string, fields: Record<string, string>): string {
    const a = fields.a || "#2563eb";
    const b = fields.b || "#f8fafc";
    if (has(slug, "contrast")) return `color: ${a};\nbackground: ${b};`;
    if (has(slug, "gradient") || has(slug, "mesh")) return `background: linear-gradient(135deg, ${a}, ${b});`;
    if (has(slug, "shadow") || has(slug, "neumorphism") || has(slug, "glass")) {
        return `box-shadow: 0 10px 30px ${a}33;\nbackdrop-filter: blur(8px);`;
    }
    if (has(slug, "radius") || has(slug, "blob")) return `border-radius: ${Number.parseFloat(a) || 12}px;`;
    if (has(slug, "clamp") || has(slug, "type-scale") || has(slug, "px-rem") || has(slug, "viewport") || has(slug, "responsive-font")) {
        const px = Number.parseFloat(a) || 16;
        return `font-size: clamp(1rem, ${px / 16}vw, ${px}px);\nfont-size: ${px / 16}rem; /* ${px}px */`;
    }
    if (has(slug, "grid") || has(slug, "flexbox") || has(slug, "spacing")) {
        return `.row {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: ${Number.parseFloat(a) || 16}px;\n}`;
    }
    if (has(slug, "triangle")) {
        return `.triangle {\n  width: 0;\n  height: 0;\n  border-left: 12px solid transparent;\n  border-right: 12px solid transparent;\n  border-bottom: 20px solid ${a};\n}`;
    }
    if (has(slug, "loader") || has(slug, "keyframes") || has(slug, "bezier")) {
        return `@keyframes spin { to { transform: rotate(360deg); } }\n.spinner { animation: spin 1s linear infinite; }`;
    }
    if (has(slug, "filter-from-color")) return `filter: brightness(0) saturate(100%) invert(32%) sepia(98%) saturate(1842%) hue-rotate(201deg);`;
    if (has(slug, "button")) return `button {\n  background: ${a};\n  color: ${b};\n  border-radius: 8px;\n  padding: 0.6rem 1rem;\n}`;
    if (has(slug, "scrollbar")) return `*::-webkit-scrollbar { width: 10px; }\n*::-webkit-scrollbar-thumb { background: ${a}; }`;
    if (has(slug, "noise") || has(slug, "pattern")) {
        return `background-image: repeating-linear-gradient(45deg, ${a} 0 2px, ${b} 2px 8px);`;
    }
    if (has(slug, "wave") || has(slug, "svg-blob")) {
        return `<svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg"><path fill="${a}" d="M0 60 Q 100 0 200 60 T 400 60 V120 H0Z"/></svg>`;
    }
    return `${a}\n${b}\nbackground: ${a};\ncolor: ${b};`;
}