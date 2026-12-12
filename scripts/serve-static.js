import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, relative, isAbsolute, resolve } from "node:path";

const root = resolve(process.argv[2] || "dist");
const port = Number(process.argv[3] || 4173);
const productionBase = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";
const projectPrefix = "/Ban-Indlandcalculator";
const mime = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".webmanifest":"application/manifest+json", ".svg":"image/svg+xml", ".txt":"text/plain; charset=utf-8", ".xml":"application/xml; charset=utf-8" };

createServer(async (request, response) => {
  try {
    const url = new URL(request.url || "/", "http://127.0.0.1");
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === projectPrefix) pathname = "/";
    else if (pathname.startsWith(projectPrefix + "/")) pathname = pathname.slice(projectPrefix.length);
    const relativePath = pathname.startsWith("/") ? pathname.slice(1) : pathname;
    const requestPath = relativePath.endsWith("/") ? join(relativePath, "index.html") : (relativePath || "index.html");
    const file = resolve(root, requestPath);
    const fromRoot = relative(root, file);
    if (fromRoot === ".." || fromRoot.startsWith("../") || isAbsolute(fromRoot)) throw new Error("Invalid path");
    let body = await readFile(file);
    if (extname(file) === ".html") {
      const previewPrefix = url.pathname === projectPrefix || url.pathname.startsWith(projectPrefix + "/") ? "http://" + request.headers.host + projectPrefix + "/" : "http://" + request.headers.host + "/";
      body = Buffer.from(body.toString("utf8").replaceAll(productionBase, previewPrefix), "utf8");
    }
    response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream", "cache-control": "no-store" });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}).listen(port, "127.0.0.1", () => process.stdout.write("Static preview listening on http://127.0.0.1:" + port + "\n"));
