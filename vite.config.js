import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      // Prerenders every page to plain HTML at build time, so the site can be
      // served from any static host with no server, and every page's content
      // is in the HTML for search engines and AI crawlers. The fallback is
      // build/404.html, which wrangler.jsonc serves for unknown paths.
      adapter: adapter({ fallback: "404.html" }),
    }),
  ],
});
