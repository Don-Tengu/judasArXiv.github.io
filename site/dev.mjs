import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { buildSite } from "./build.mjs";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const { outDir } = buildSite();
const port = Number(process.env.PORT ?? 4321);

const server = http.createServer((req, res) => {
  const reqPath = (req.url ?? "/").split("?")[0];
  let filePath = path.join(outDir, reqPath === "/" ? "index.html" : reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  if (!filePath.startsWith(outDir) || !fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end("Not Found");
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": MIME[ext] ?? "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(port, () => {
  console.log(`Serving blog at http://localhost:${port}`);
});
