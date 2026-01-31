import { CompileRequest, CompilerError, log } from "shared-utils";
import { TermuxConnector } from "./TermuxConnector";

const connector = new TermuxConnector();

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/status") {
      try {
        const status = await connector.checkEnvironment();
        return Response.json({ success: true, status });
      } catch (err) {
        const error = err as CompilerError;
        if (err instanceof CompilerError) {
          return Response.json(error.toResponse());
        }
        return Response.json({ success: false, error: String(err) });
      }
    }
    if (url.pathname === "/compile" && req.method === "POST") {
      const body: CompileRequest = await req.json();
      try {
        const result = await connector.compile(body);
        return Response.json({ success: true, result });
      } catch (err) {
        const error = err as CompilerError;
        if (err instanceof CompilerError) {
          return Response.json(error.toResponse());
        }
        return Response.json({ success: false, error: String(err) });
      }
    }
    if (url.pathname === "/run" && req.method === "POST") {
      const body = await req.json();
      const binaryPath =
        typeof body === "object" && body !== null && "binaryPath" in body
          ? (body.binaryPath as string)
          : undefined;
      if (!binaryPath) {
        return Response.json({ success: false, error: "Missing binaryPath" });
      }
      try {
        const result = await connector.run(binaryPath);
        return Response.json({ success: true, result });
      } catch (err) {
        const error = err as CompilerError;
        if (err instanceof CompilerError) {
          return Response.json(error.toResponse());
        }
        return Response.json({ success: false, error: String(err) });
      }
    }
    return new Response("Not Found", { status: 404 });
  },
});
log(`Backend running on http://localhost:${server.port}`);
