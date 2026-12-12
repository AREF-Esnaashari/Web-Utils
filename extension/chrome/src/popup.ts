// The Web Utils popup: pick a tool, fill in the form built from its input
// schema, run it locally. Uses the same tool code as the MCP server.
import { TOOLS } from "@/lib/mcp/server";

type Prop = { type?: string; enum?: string[]; default?: unknown; description?: string; minimum?: number; maximum?: number };

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const select = $<HTMLSelectElement>("tool");
const form = $<HTMLFormElement>("form");
const output = $<HTMLPreElement>("output");
const copy = $<HTMLButtonElement>("copy");
const STORAGE_KEY = "webutils.popup.tool";

for (const t of TOOLS) select.add(new Option(t.title, t.name));
select.value = localStorage.getItem(STORAGE_KEY) ?? TOOLS[0].name;

function render() {
    const tool = TOOLS.find((t) => t.name === select.value) ?? TOOLS[0];
    localStorage.setItem(STORAGE_KEY, tool.name);
    $("description").textContent = tool.description;
    form.replaceChildren();
    output.textContent = "";
    output.classList.remove("error");
    copy.disabled = true;

    for (const [key, raw] of Object.entries(tool.inputSchema.properties)) {
        const prop = raw as Prop;
        const id = `f-${key}`;
        const label = document.createElement("label");
        label.htmlFor = id;
        label.textContent = key.replace(/_/g, " ");
        let field: HTMLElement;
        if (prop.enum) {
            const s = document.createElement("select");
            for (const v of prop.enum) s.add(new Option(v, v));
            if (typeof prop.default === "string") s.value = prop.default;
            field = s;
        } else if (prop.type === "boolean") {
            const c = document.createElement("input");
            c.type = "checkbox";
            c.checked = prop.default === true;
            label.className = "check";
            c.id = id;
            label.prepend(c);
            form.append(label);
            continue;
        } else if (prop.type === "integer" || prop.type === "number") {
            const n = document.createElement("input");
            n.type = "number";
            if (prop.minimum !== undefined) n.min = String(prop.minimum);
            if (prop.maximum !== undefined) n.max = String(prop.maximum);
            n.value = prop.default !== undefined ? String(prop.default) : "";
            field = n;
        } else {
            const ta = document.createElement("textarea");
            ta.placeholder = prop.description ?? "";
            ta.spellcheck = false;
            field = ta;
        }
        field.id = id;
        form.append(label, field);
    }
    (form.querySelector("textarea, input, select") as HTMLElement | null)?.focus();
}

async function run() {
    const tool = TOOLS.find((t) => t.name === select.value);
    if (!tool) return;
    const args: Record<string, unknown> = {};
    for (const [key, raw] of Object.entries(tool.inputSchema.properties)) {
        const prop = raw as Prop;
        const el = document.getElementById(`f-${key}`) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
        if (!el) continue;
        if (prop.type === "boolean") args[key] = (el as HTMLInputElement).checked;
        else if (prop.type === "integer" || prop.type === "number") {
            if (el.value !== "") args[key] = Number(el.value);
        } else args[key] = el.value;
    }
    try {
        output.textContent = await tool.run(args);
        output.classList.remove("error");
        copy.disabled = false;
    } catch (e) {
        output.textContent = (e as Error).message;
        output.classList.add("error");
        copy.disabled = true;
    }
}

select.addEventListener("change", render);
$("run").addEventListener("click", () => void run());
copy.addEventListener("click", () => {
    void navigator.clipboard.writeText(output.textContent ?? "").then(() => {
        copy.textContent = "Copied";
        setTimeout(() => (copy.textContent = "Copy result"), 1200);
    });
});
document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        void run();
    }
});

render();
