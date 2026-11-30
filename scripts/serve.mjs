import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname } from "node:path";

const root = new URL("../", import.meta.url);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mp4": "video/mp4",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};
const port = Number(process.env.PORT ?? 4173);

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, "http://localhost");
    const path =
      pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
    const file = new URL(`.${path}`, root);
    const type = types[extname(file.pathname)];
    const allowed =
      file.href === new URL("index.html", root).href ||
      file.href.startsWith(new URL("assets/", root).href);
    if (allowed && type && (await stat(file)).isFile()) {
      response.writeHead(200, { "Content-Type": type });
      createReadStream(file).pipe(response);
      return;
    }
  } catch (error) {
    if (!(error instanceof URIError) && error.code !== "ENOENT")
      console.error(error);
  }
  response.writeHead(404).end();
}).listen(port, "127.0.0.1", () =>
  console.log(`Sorrow — http://localhost:${port}`),
);
