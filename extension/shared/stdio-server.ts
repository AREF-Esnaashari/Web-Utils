// MCP over stdio: one JSON-RPC message per line on stdin, one response per
// line on stdout. Logs go to stderr, because stdout belongs to the protocol.
// Used by the Claude Desktop extension and the VS Code extension's local mode.
import { createInterface } from "node:readline";
import { handleMcpMessage } from "@/lib/mcp/server";

const send = (message: unknown) => process.stdout.write(`${JSON.stringify(message)}\n`);

const lines = createInterface({ input: process.stdin, crlfDelay: Infinity });

lines.on("line", async (line) => {
    if (!line.trim()) return;
    let message: unknown;
    try {
        message = JSON.parse(line);
    } catch {
        send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error: the line is not JSON." } });
        return;
    }
    try {
        if (Array.isArray(message)) {
            const replies = (await Promise.all(message.map(handleMcpMessage))).filter((r) => r !== null);
            if (replies.length) send(replies);
        } else {
            const reply = await handleMcpMessage(message);
            if (reply) send(reply);
        }
    } catch (e) {
        process.stderr.write(`web-utils: ${(e as Error).stack ?? e}\n`);
        const id = (message as { id?: string | number }).id ?? null;
        send({ jsonrpc: "2.0", id, error: { code: -32603, message: "Internal error." } });
    }
});

lines.on("close", () => process.exit(0));
process.stderr.write("web-utils MCP server ready on stdio\n");
