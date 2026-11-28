import { cp, mkdir, rm } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const output = new URL("dist/", root);

await rm(output, { force: true, recursive: true });
await mkdir(output);
for (const entry of ["index.html", "assets"]) {
  await cp(new URL(entry, root), new URL(entry, output), { recursive: true });
}
