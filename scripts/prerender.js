import { readFile, rm, writeFile } from "node:fs/promises";

const placeholder = "<!--install-buttons-->";
const { render } = await import("../dist-ssr/entry-server.js");
const file = new URL("../dist/index.html", import.meta.url);
const html = await readFile(file, "utf8");
if (!html.includes(placeholder)) throw new Error(`Missing ${placeholder} in dist/index.html`);
await writeFile(file, html.replace(placeholder, render()));
await rm(new URL("../dist-ssr", import.meta.url), { recursive: true, force: true });
