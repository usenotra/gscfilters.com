import { readFile, rm, writeFile } from "node:fs/promises";

const { renderSlots } = await import("../dist-ssr/entry-server.js");
const file = new URL("../dist/index.html", import.meta.url);
let html = await readFile(file, "utf8");
for (const [name, markup] of Object.entries(renderSlots())) {
  const placeholder = `<!--${name}-->`;
  if (!html.includes(placeholder)) throw new Error(`Missing ${placeholder} in dist/index.html`);
  html = html.replace(placeholder, markup);
}
await writeFile(file, html);
await rm(new URL("../dist-ssr", import.meta.url), { recursive: true, force: true });
