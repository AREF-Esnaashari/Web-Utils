// Web Utils for VS Code: editor commands that run the Web Utils tools on the
// selection, and an MCP server definition so agent mode can call them too.
import * as path from "node:path";
import * as vscode from "vscode";
import { TOOLS, changeCase } from "@/lib/mcp/server";

type Tool = (typeof TOOLS)[number];
const toolByName = (name: string) => TOOLS.find((t) => t.name === name)!;

/** The tool's main text argument: the first required string property. */
function textArg(tool: Tool): string | undefined {
    return tool.inputSchema.required?.find((k) => (tool.inputSchema.properties[k] as { type?: string }).type === "string");
}

async function askForOptions(tool: Tool, skip: string | undefined): Promise<Record<string, unknown> | undefined> {
    const args: Record<string, unknown> = {};
    for (const [key, raw] of Object.entries(tool.inputSchema.properties)) {
        if (key === skip) continue;
        const prop = raw as { type?: string; enum?: string[]; default?: unknown };
        if (prop.enum) {
            const pick = await vscode.window.showQuickPick(prop.enum, { title: `${tool.title}: ${key}`, placeHolder: String(prop.default ?? "") });
            if (pick === undefined) return undefined;
            args[key] = pick;
        } else if (prop.type === "boolean") {
            const pick = await vscode.window.showQuickPick(["No", "Yes"], { title: `${tool.title}: ${key}?` });
            if (pick === undefined) return undefined;
            args[key] = pick === "Yes";
        } else if (prop.type === "integer" || prop.type === "number") {
            const value = await vscode.window.showInputBox({ title: `${tool.title}: ${key}`, value: String(prop.default ?? "") });
            if (value === undefined) return undefined;
            args[key] = Number(value);
        }
    }
    return args;
}

/** Runs a tool on each selection (or the whole document) and replaces it with the result. */
async function runOnSelection(tool: Tool, presetArgs?: Record<string, unknown>) {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
        void vscode.window.showWarningMessage("Open a file and select some text first.");
        return;
    }
    const key = textArg(tool);
    const options = presetArgs ?? (await askForOptions(tool, key));
    if (!options) return;

    const doc = editor.document;
    const ranges = editor.selections.map((s) => (s.isEmpty ? new vscode.Range(doc.positionAt(0), doc.positionAt(doc.getText().length)) : s));
    const results: { range: vscode.Range; text: string }[] = [];
    for (const range of ranges) {
        try {
            results.push({ range, text: await tool.run(key ? { ...options, [key]: doc.getText(range) } : options) });
        } catch (e) {
            void vscode.window.showErrorMessage(`${tool.title}: ${(e as Error).message}`);
            return;
        }
    }
    await editor.edit((edit) => results.forEach(({ range, text }) => edit.replace(range, text)));
}

export function activate(context: vscode.ExtensionContext) {
    const reg = (id: string, fn: () => unknown) => context.subscriptions.push(vscode.commands.registerCommand(id, fn));

    reg("webUtils.runTool", async () => {
        const pick = await vscode.window.showQuickPick(
            TOOLS.map((t) => ({ label: t.title, detail: t.description, tool: t })),
            { title: "Web Utils", placeHolder: "Pick a tool to run on the selection" },
        );
        if (pick) await runOnSelection(pick.tool);
    });
    reg("webUtils.formatJson", () => runOnSelection(toolByName("format_json"), { repair: false }));
    reg("webUtils.base64Encode", () => runOnSelection(toolByName("base64_encode"), {}));
    reg("webUtils.base64Decode", () => runOnSelection(toolByName("base64_decode"), {}));
    reg("webUtils.changeCase", async () => {
        const to = await vscode.window.showQuickPick(["camel", "pascal", "snake", "kebab", "constant", "upper", "lower", "title", "sentence"], { title: "Change case to" });
        if (to) await runOnSelection({ ...toolByName("change_case"), run: (a) => changeCase(String(a.text), to as Parameters<typeof changeCase>[1]) }, {});
    });
    reg("webUtils.insertUuid", async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) return;
        await editor.edit((edit) => editor.selections.forEach((s) => edit.replace(s, crypto.randomUUID())));
    });

    // Agent mode: offer the Web Utils MCP server, run locally or hosted.
    const changed = new vscode.EventEmitter<void>();
    context.subscriptions.push(
        changed,
        vscode.workspace.onDidChangeConfiguration((e) => e.affectsConfiguration("webUtils.mcp") && changed.fire()),
        vscode.lm.registerMcpServerDefinitionProvider("webUtils", {
            onDidChangeMcpServerDefinitions: changed.event,
            provideMcpServerDefinitions: () => {
                const config = vscode.workspace.getConfiguration("webUtils.mcp");
                if (config.get("mode") === "remote") {
                    return [new vscode.McpHttpServerDefinition("Web Utils", vscode.Uri.parse("https://webutils.site/mcp"), {}, "1.0.0")];
                }
                const server = path.join(context.extensionPath, "dist", "server.mjs");
                return [new vscode.McpStdioServerDefinition("Web Utils", config.get<string>("nodePath") || "node", [server], {}, "1.0.0")];
            },
        }),
    );
}

export function deactivate() {}
