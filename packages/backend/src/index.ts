import { CompileRequest, CompilerError, log } from "shared-utils";
import { TermuxConnector } from "./TermuxConnector";

const connector = new TermuxConnector();

// Mode configuration
const OFFLINE_MODE = process.env.OFFLINE_MODE === "true" || true;
const ONLINE_MODE = !OFFLINE_MODE;

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    // Mode info endpoint
    if (url.pathname === "/mode") {
      return Response.json({
        mode: OFFLINE_MODE ? "offline" : "online",
        features: {
          compile: OFFLINE_MODE,
          run: OFFLINE_MODE,
          status: OFFLINE_MODE,
          accounts: ONLINE_MODE,
          sync: ONLINE_MODE,
        },
      });
    }

    // === OFFLINE FEATURES (IDE functionality) ===
    if (OFFLINE_MODE) {
      // Environment status check
      if (url.pathname === "/status") {
        try {
          const status = await connector.checkEnvironment();
          return Response.json({ success: true, status });
        } catch (err) {
          if (err instanceof CompilerError) {
            return Response.json((err as CompilerError).toResponse());
          }
          return Response.json({ success: false, error: String(err) });
        }
      }
    }

    // Compile source code
    if (url.pathname === "/compile" && req.method === "POST") {
      try {
        const body: CompileRequest = await req.json();
        const result = await connector.compile(body);
        return Response.json({ success: true, result });
      } catch (err) {
        if (err instanceof CompilerError) {
          return Response.json((err as CompilerError).toResponse());
        }
        return Response.json({ success: false, error: String(err) });
      }
    }

    // Run compiled binary
    if (url.pathname === "/run" && req.method === "POST") {
      try {
        const body = await req.json();
        const binaryPath =
          typeof body === "object" && body !== null && "binaryPath" in body
            ? (body.binaryPath as string)
            : undefined;
        if (!binaryPath) {
          return Response.json({ success: false, error: "Missing binaryPath" });
        }
        const result = await connector.run(binaryPath);
        return Response.json({ success: true, result });
      } catch (err) {
        if (err instanceof CompilerError) {
          return Response.json((err as CompilerError).toResponse());
        }
        return Response.json({ success: false, error: String(err) });
      }
    }

    // === ONLINE FEATURES (accounts, sync, etc.) ===
    if (ONLINE_MODE) {
      // Account management
      if (url.pathname === "/auth/login" && req.method === "POST") {
        return Response.json({
          success: false,
          error: "Online features not implemented yet",
        });
      }

      if (url.pathname === "/auth/register" && req.method === "POST") {
        return Response.json({
          success: false,
          error: "Online features not implemented yet",
        });
      }

      // Project sync
      if (url.pathname === "/sync/upload" && req.method === "POST") {
        return Response.json({
          success: false,
          error: "Online features not implemented yet",
        });
      }

      if (url.pathname === "/sync/download" && req.method === "GET") {
        return Response.json({
          success: false,
          error: "Online features not implemented yet",
        });
      }
    }

    // Mode-specific error responses
    if (
      !OFFLINE_MODE &&
      ["/status", "/compile", "/run"].includes(url.pathname)
    ) {
      return Response.json({
        success: false,
        error: "IDE features only available in offline mode",
      });
    }

    if (
      (!ONLINE_MODE && url.pathname.startsWith("/auth")) ||
      url.pathname.startsWith("/sync")
    ) {
      return Response.json({
        success: false,
        error: "Account and sync features only available in online mode",
      });
    }

    return new Response("Not Found", { status: 404 });
  },
});
log(`Backend running on http://localhost:${server.port}`);
log(
  `Mode: ${OFFLINE_MODE ? "OFFLINE" : "ONLINE"} (IDE features: ${OFFLINE_MODE ? "enabled" : "disabled"})`,
);
