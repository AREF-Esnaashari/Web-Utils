// Cloudflare Worker for webutils.site. It serves the static export (out/)
// through the ASSETS binding, and answers the MCP endpoint at /mcp.
// Configured in wrangler.jsonc (`main`: lib/mcp/http.ts). Only /mcp runs this
// code first; every other path is served straight from the assets.
import { SERVER_INFO, SUPPORTED_PROTOCOL_VERSIONS, handleMcpMessage } from "@/lib/mcp/server";

interface Env {
    ASSETS: { fetch(request: Request): Promise<Response> };
}

const CORS: Record<string, string> = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
    "Access-Control-Max-Age": "86400",
};

const MAX_BODY_BYTES = 1024 * 1024;

function json(body: unknown, status = 200): Response {
    return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS } });
}

export async function handleMcpHttp(request: Request): Promise<Response> {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });

    // A GET would open a server-to-client event stream. This server is stateless
    // and never sends unprompted messages, so it doesn't offer one. A plain GET
    // from a browser gets a short description instead.
    if (request.method === "GET") {
        if ((request.headers.get("Accept") ?? "").includes("text/event-stream")) {
            return new Response(null, { status: 405, headers: { Allow: "POST, OPTIONS", ...CORS } });
        }
        return json({ ...SERVER_INFO, transport: "streamable-http", endpoint: "/mcp", protocolVersions: SUPPORTED_PROTOCOL_VERSIONS });
    }
    if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "GET, POST, OPTIONS", ...CORS } });

    const length = Number(request.headers.get("Content-Length") ?? 0);
    if (length > MAX_BODY_BYTES) return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request too large." } }, 413);

    let message: unknown;
    try {
        const text = await request.text();
        if (text.length > MAX_BODY_BYTES) return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request too large." } }, 413);
        message = JSON.parse(text);
    } catch {
        return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error: the body is not JSON." } }, 400);
    }

    if (Array.isArray(message)) {
        const responses = (await Promise.all(message.map(handleMcpMessage))).filter((r) => r !== null);
        return responses.length ? json(responses) : new Response(null, { status: 202, headers: CORS });
    }
    const response = await handleMcpMessage(message);
    return response ? json(response) : new Response(null, { status: 202, headers: CORS });
}

const worker = {
    async fetch(request: Request, env: Env): Promise<Response> {
        const { pathname } = new URL(request.url);
        if (pathname === "/mcp" || pathname === "/mcp/") return handleMcpHttp(request);
        return env.ASSETS.fetch(request);
    },
};

export default worker;
