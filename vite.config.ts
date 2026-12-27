import { existsSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Your live address. Change it if the repository is not named Rachnas1.github.io.
const SITE_URL = "https://rachnas1.github.io/";

// Add public/portrait.jpg and public/resume.pdf and they appear on the site at the next build.
const portrait = ["portrait.jpg", "portrait.jpeg", "portrait.png", "portrait.webp"].find((f) => existsSync(`public/${f}`));

export default defineConfig({
  base: "./",
  define: {
    __PORTRAIT__: JSON.stringify(portrait ?? null),
    __RESUME__: JSON.stringify(existsSync("public/resume.pdf") ? "resume.pdf" : null),
  },
  plugins: [
    react(),
    tailwindcss(),
    { name: "site-url", transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", SITE_URL) },
  ],
});
