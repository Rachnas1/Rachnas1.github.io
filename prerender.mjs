// Writes the finished page into index.html, so it shows at once and search engines can read it.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { render } from "./.ssr/entry-server.js";

const file = "dist/index.html";
const html = readFileSync(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error("placeholder missing in index.html");
writeFileSync(file, html.replace("<!--app-->", () => render()));
rmSync(".ssr", { recursive: true });
console.log("page content written into dist/index.html");
