import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildPublicBlog } from "./build.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
};

let result = buildPublicBlog();
let outDir = result.outDir;

let rebuildTimer = null;
function scheduleRebuild(reason) {
  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(() => {
    try {
      result = buildPublicBlog();
      outDir = result.outDir;
      console.log(
        `[rebuild] (${reason}) ${result.zhCount} zh-Hant + ${result.enCount} en posts`
      );
    } catch (err) {
      console.error("[rebuild error]", err);
    }
  }, 120);
}

for (const watchDir of [path.join(__dirname, "posts"), path.join(__dirname, "src")]) {
  if (fs.existsSync(watchDir)) {
    fs.watch(watchDir, { recursive: true }, (_, filename) => {
      scheduleRebuild(filename || path.basename(watchDir));
    });
  }
}

const port = Number(process.env.PORT ?? 4322);

const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url ?? "/").split("?")[0]);
  let filePath = path.join(outDir, reqPath === "/" ? "index.html" : reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  if (!filePath.startsWith(outDir) || !fs.existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 // NOT FOUND");
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": MIME[ext] ?? "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(port, () => {
  console.log(`Serving public cyber blog at http://localhost:${port}`);
});
