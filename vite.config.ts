import { readFileSync } from "node:fs"
import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv, type Plugin } from "vite"

import { BRAND_NAME, siteUrl } from "./src/lib/brand"

const MANIFEST_PATH = "/site.webmanifest"

// The page's title and meta tags and the install manifest name the brand and the site's address from src/lib/brand.ts
// and SITE_URL, so a new name or domain is one line. The manifest is written from site.webmanifest at the root.
function brandPlugin(url: string): Plugin {
  const fill = (text: string) => text.replaceAll("%BRAND%", BRAND_NAME).replaceAll("%SITE_URL%", url)
  const manifest = () => fill(readFileSync(path.resolve(import.meta.dirname, "site.webmanifest"), "utf8"))
  return {
    name: "brand",
    transformIndexHtml: fill,
    configureServer(server) {
      server.middlewares.use(MANIFEST_PATH, (_request, response) => {
        response.setHeader("Content-Type", "application/manifest+json")
        response.end(manifest())
      })
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: MANIFEST_PATH.slice(1), source: manifest() })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")
  return {
    plugins: [react(), tailwindcss(), brandPlugin(siteUrl(env.SITE_URL))],
    resolve: {
      alias: { "@": path.resolve(import.meta.dirname, "./src") },
    },
  }
})
